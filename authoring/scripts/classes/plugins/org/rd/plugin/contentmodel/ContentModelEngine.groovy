package plugins.org.rd.plugin.contentmodel

import groovy.transform.CompileStatic

import com.fasterxml.jackson.databind.ObjectMapper

import javax.xml.parsers.DocumentBuilderFactory
import org.w3c.dom.Element
import org.w3c.dom.Node

import java.io.ByteArrayInputStream
import java.nio.charset.StandardCharsets
import java.security.MessageDigest

/**
 * Pure content-model logic for Content Model Manager: primitives, XML (de)serialization of the model items,
 * flattening of fragments and repeat groups, validation (cycles, duplicates, references), form-definition
 * generation, where-used, dependency closure and fingerprints.
 *
 * No Studio services are used here, so the same class runs in Studio REST scripts and in offline tests.
 *
 * Model maps (plain JDK types):
 *   field:    [id, label, description, help, primitive, control, defaultValue, required, constraints:[:], properties:[:],
 *              allowedTypes:[], itemMode, repoPath, options:[[key,value]], members:[[kind,ref]], version]
 *   fragment: [id, label, description, members:[[kind,ref]], version]
 *   type:     [id, label, description, objectType, previewable, displayTemplate, quickCreate, quickCreatePath,
 *              mergeStrategy, sections:[[title, description, members:[[kind,ref]]]], version]
 *   member:   kind is 'field' or 'fragment', ref is the field or fragment id.
 */
final class ContentModelEngine {

    /** Fragments are deferred: they do not map to a current concept in Studio's form engine. */
    static final boolean FRAGMENTS_ENABLED = false
    static final String BASE_PATH = '/site/content-model'
    static final String FIELDS_PATH = BASE_PATH + '/fields'
    static final String FRAGMENTS_PATH = BASE_PATH + '/fragments'
    static final String TYPES_PATH = BASE_PATH + '/types'
    static final String DISTRIBUTIONS_PATH = BASE_PATH + '/distributions'

    static final String CT_PREFIX = '/component/plugins/org/rd/plugin/contentmodel/'
    static final String CT_FIELD = CT_PREFIX + 'field'
    static final String CT_FRAGMENT = CT_PREFIX + 'fragment'
    static final String CT_TYPE = CT_PREFIX + 'type'
    static final String CT_DISTRIBUTION = CT_PREFIX + 'distribution'

    static final String ID_PATTERN = '^[a-z][a-zA-Z0-9]*$'
    static final String TYPE_ID_PATTERN = '^/[a-z0-9][a-z0-9/_-]*$'
    static final List<String> KNOWN_SUFFIXES = ['_s', '_t', '_i', '_l', '_f', '_d', '_b', '_dt', '_to', '_html', '_o', '_txt', '_en']

    /** primitive -> [suffix, openSearch, label, controls] */
    static final Map<String, Map> PRIMITIVES = [
        string : [suffix: '_s', openSearch: 'keyword', label: 'String', controls: [
            'input', 'textarea', 'dropdown', 'image-picker', 'video-picker', 'transcoded-video-picker',
            'aws-file-upload', 'file-name', 'auto-filename', 'internal-name', 'locale-selector',
            'label', 'uuid', 'colorPicker', 'input-email', 'input-link', 'input-phone'
        ]],
        text   : [suffix: '_t', openSearch: 'text', label: 'Text (tokenized)', controls: ['input', 'textarea']],
        html   : [suffix: '_html', openSearch: 'text', label: 'HTML', controls: ['rte', 'textarea']],
        int    : [suffix: '_i', openSearch: 'integer', label: 'Integer', controls: ['numeric-input', 'dropdown']],
        long   : [suffix: '_l', openSearch: 'long', label: 'Long integer', controls: ['numeric-input']],
        float  : [suffix: '_f', openSearch: 'float', label: 'Float', controls: ['numeric-input', 'dropdown', 'page-nav-order']],
        double : [suffix: '_d', openSearch: 'double', label: 'Double', controls: ['numeric-input']],
        boolean: [suffix: '_b', openSearch: 'boolean', label: 'Boolean', controls: ['checkbox', 'disabled', 'forcehttps']],
        date   : [suffix: '_dt', openSearch: 'date', label: 'Date', controls: ['date-time', 'expired-date']],
        time   : [suffix: '_to', openSearch: 'date', label: 'Time', controls: ['time']],
        object : [suffix: '_o', openSearch: 'object (nested items)', label: 'Array / object', controls: ['repeat', 'node-selector', 'checkbox-group']]
    ]

    /** Controls that never get a suffix (Studio system fields). */
    static final List<String> UNSUFFIXED_CONTROLS = ['file-name', 'auto-filename', 'internal-name', 'disabled', 'page-nav-order', 'forcehttps', 'label']
    static final List<String> UNSUFFIXED_IDS = ['internal-name', 'file-name', 'disabled', 'placeInNav', 'forceHttps', 'expired_dt']

    private ContentModelEngine() {}

    // ------------------------------------------------------------------------------------------------ primitives

    static String suffixFor(Map field) {
        String control = str(field.control)
        String id = str(field.id)
        if (control in UNSUFFIXED_CONTROLS || id in UNSUFFIXED_IDS) {
            return ''
        }
        Map p = PRIMITIVES[str(field.primitive)]
        return p ? p.suffix : ''
    }

    /** The element name written to form-definition.xml and stored in content. */
    static String xmlId(Map field) {
        return str(field.id) + suffixFor(field)
    }

    static List<Map> primitiveCatalog() {
        return PRIMITIVES.collect { k, v -> [id: k, suffix: v.suffix, openSearch: v.openSearch, label: v.label, controls: v.controls] }
    }

    // ------------------------------------------------------------------------------------------------ helpers

    static String str(def v) {
        return v == null ? '' : String.valueOf(v).trim()
    }

    static boolean bool(def v) {
        return v instanceof Boolean ? v : str(v).equalsIgnoreCase('true')
    }

    static String sha256(String text) {
        MessageDigest md = MessageDigest.getInstance('SHA-256')
        return md.digest((text ?: '').getBytes(StandardCharsets.UTF_8)).encodeHex().toString()
    }

    static String esc(def v) {
        String s = v == null ? '' : String.valueOf(v)
        return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')
    }

    // Studio's plugin script classloader does not include groovy-json or groovy-xml,
    // so JSON uses Jackson (shipped with Studio) and XML uses the JDK DOM parser.
    private static final ObjectMapper JSON = new ObjectMapper()

    static String toJson(def value) {
        return JSON.writeValueAsString(value)
    }

    static Map parseJsonMap(String json) {
        if (!json?.trim()) {
            return [:]
        }
        try {
            def v = JSON.readValue(json, Object)
            return v instanceof Map ? (Map) v : [:]
        } catch (Exception e) {
            return [:]
        }
    }

    static List parseJsonList(String json) {
        if (!json?.trim()) {
            return []
        }
        try {
            def v = JSON.readValue(json, Object)
            return v instanceof List ? (List) v : []
        } catch (Exception e) {
            return []
        }
    }

    static String slug(String id) {
        return str(id).replaceAll('[^A-Za-z0-9_-]', '-').replaceAll('^-+', '')
    }

    static String fieldPath(String id) { return FIELDS_PATH + '/' + slug(id) + '.xml' }
    static String fragmentPath(String id) { return FRAGMENTS_PATH + '/' + slug(id) + '.xml' }
    static String typePath(String typeId) { return TYPES_PATH + '/' + slug(typeId) + '.xml' }
    static String distributionPath(String targetSite) { return DISTRIBUTIONS_PATH + '/' + slug(targetSite) + '.xml' }

    /** Path of the generated form definition, relative to the repository root. */
    static String formDefinitionPath(String typeId) {
        return '/config/studio/content-types' + str(typeId) + '/form-definition.xml'
    }

    /** Path of the generated form definition, relative to the studio configuration module. */
    static String formDefinitionConfigPath(String typeId) {
        return '/content-types' + str(typeId) + '/form-definition.xml'
    }

    // ------------------------------------------------------------------------------------------------ members XML

    private static void appendMembers(StringBuilder sb, List members, String indent) {
        sb.append(indent).append('<members_o item-list="true">\n')
        (members ?: []).each { m ->
            sb.append(indent).append('\t<item>\n')
            sb.append(indent).append('\t\t<kind_s>').append(esc(str(m.kind) ?: 'field')).append('</kind_s>\n')
            sb.append(indent).append('\t\t<ref_s>').append(esc(str(m.ref))).append('</ref_s>\n')
            if (str(m.control)) {
                sb.append(indent).append('\t\t<control_s>').append(esc(str(m.control))).append('</control_s>\n')
            }
            if (m.controlProperties instanceof Map && !((Map) m.controlProperties).isEmpty()) {
                sb.append(indent).append('\t\t<controlProperties_s>').append(esc(JSON.writeValueAsString(m.controlProperties))).append('</controlProperties_s>\n')
            }
            if (m.overrides instanceof Map && !((Map) m.overrides).isEmpty()) {
                sb.append(indent).append('\t\t<overrides_s>').append(esc(JSON.writeValueAsString(m.overrides))).append('</overrides_s>\n')
            }
            sb.append(indent).append('\t</item>\n')
        }
        sb.append(indent).append('</members_o>\n')
    }

    private static List readMembers(def node) {
        List out = []
        kids(node, "item").each { item ->
            String ref = str(txt(kids(item, "ref_s")))
            if (ref) {
                Map m = [kind: (str(txt(kids(item, "kind_s"))) ?: 'field'), ref: ref]
                String ctrl = str(txt(kids(item, "control_s")))
                if (ctrl) m.control = ctrl
                String cprops = str(txt(kids(item, "controlProperties_s")))
                if (cprops) {
                    try {
                        def parsed = JSON.readValue(cprops, Map.class)
                        if (parsed instanceof Map && !parsed.isEmpty()) m.controlProperties = parsed
                    } catch (Exception ignored) { }
                }
                String ovs = str(txt(kids(item, "overrides_s")))
                if (ovs) {
                    try {
                        def parsedOv = JSON.readValue(ovs, Map.class)
                        if (parsedOv instanceof Map && !parsedOv.isEmpty()) m.overrides = parsedOv
                    } catch (Exception ignored) { }
                }
                out << m
            }
        }
        return out
    }

    private static void appendStrings(StringBuilder sb, String element, String child, List values, String indent) {
        sb.append(indent).append('<').append(element).append(' item-list="true">\n')
        (values ?: []).each { v ->
            sb.append(indent).append('\t<item><').append(child).append('>').append(esc(str(v))).append('</').append(child).append('></item>\n')
        }
        sb.append(indent).append('</').append(element).append('>\n')
    }

    private static List<String> readStrings(def node, String child) {
        List<String> out = []
        kids(node, "item").each { item ->
            String v = str(txt(kids(item, child)))
            if (v) {
                out << v
            }
        }
        return out
    }

    private static String header(String contentType, String fileName, String internalName, Map existing) {
        String now = java.time.Instant.now().toString()
        String objectId = str(existing?.objectId) ?: UUID.randomUUID().toString()
        String groupId = objectId.replace('-', '').substring(0, 4)
        String created = str(existing?.createdDate) ?: now
        StringBuilder sb = new StringBuilder()
        sb.append('<?xml version="1.0" encoding="UTF-8"?>\n<component>\n')
        sb.append('\t<content-type>').append(contentType).append('</content-type>\n')
        sb.append('\t<display-template/>\n\t<no-template-required/>\n\t<merge-strategy>inherit-levels</merge-strategy>\n')
        sb.append('\t<objectGroupId>').append(groupId).append('</objectGroupId>\n')
        sb.append('\t<objectId>').append(objectId).append('</objectId>\n')
        sb.append('\t<file-name>').append(esc(fileName)).append('</file-name>\n')
        sb.append('\t<folder-name/>\n')
        sb.append('\t<internal-name>').append(esc(internalName)).append('</internal-name>\n')
        sb.append('\t<createdDate>').append(esc(created)).append('</createdDate>\n')
        sb.append('\t<createdDate_dt>').append(esc(created)).append('</createdDate_dt>\n')
        sb.append('\t<lastModifiedDate>').append(now).append('</lastModifiedDate>\n')
        sb.append('\t<lastModifiedDate_dt>').append(now).append('</lastModifiedDate_dt>\n')
        return sb.toString()
    }

    static Map headerFromXml(String xml) { return headerInfo(parse(xml)) }

    private static Map headerInfo(def root) {
        return [objectId: str(txt(kids(root, "objectId"))), createdDate: str(txt(kids(root, "createdDate")))]
    }

    static def parse(String xml) {
        return XmlLite.parse(xml)
    }

    static def parseDom(String xml) {
        def factory = DocumentBuilderFactory.newInstance()
        factory.setNamespaceAware(false)
        factory.setFeature('http://apache.org/xml/features/disallow-doctype-decl', true)
        def builder = factory.newDocumentBuilder()
        def doc = builder.parse(new ByteArrayInputStream(xml.getBytes(StandardCharsets.UTF_8)))
        return doc.getDocumentElement()
    }

    // XML helpers over the JDK DOM. Studio's Groovy sandbox fails to compile nested classes
    // (SandboxTransformer.processConstructors), so parsed XML is kept as plain lists of DOM elements.

    @CompileStatic
    static def kids(def node, String name) {
        if (node instanceof Map || (node instanceof List && !(node.isEmpty()) && ((List) node).get(0) instanceof Map)) {
            def mn = node instanceof List ? ((List) node).get(0) : node
            return XmlLite.kids(mn as Map, name) as List
        }
        def out = []
        def el = (node instanceof List ? (((List) node).isEmpty() ? null : ((List) node).get(0)) : node) as Element
        if (el == null) {
            return out
        }
        def c = el.getFirstChild() as Node
        while (c != null) {
            if (c.getNodeType() == Node.ELEMENT_NODE && c.getNodeName() == name) {
                out << c
            }
            c = c.getNextSibling() as Node
        }
        return out
    }

    @CompileStatic
    static String txt(def node) {
        if (node instanceof Map || (node instanceof List && !(node.isEmpty()) && ((List) node).get(0) instanceof Map)) {
            return XmlLite.txt(node)
        }
        def el = (node instanceof List ? (((List) node).isEmpty() ? null : ((List) node).get(0)) : node) as Element
        return el == null ? '' : ((el.getTextContent() ?: '') as String)
    }

    // ------------------------------------------------------------------------------------------------ field XML

    static String fieldToXml(Map f, Map existingHeader = null) {
        String id = str(f.id)
        StringBuilder sb = new StringBuilder(header(CT_FIELD, slug(id) + '.xml', str(f.label) ?: id, existingHeader))
        sb.append('\t<fieldId_s>').append(esc(id)).append('</fieldId_s>\n')
        sb.append('\t<label_s>').append(esc(str(f.label))).append('</label_s>\n')
        sb.append('\t<description_t>').append(esc(str(f.description))).append('</description_t>\n')
        sb.append('\t<help_t>').append(esc(str(f.help))).append('</help_t>\n')
        sb.append('\t<primitive_s>').append(esc(str(f.primitive))).append('</primitive_s>\n')
        sb.append('\t<control_s>').append(esc(str(f.control))).append('</control_s>\n')
        sb.append('\t<xmlId_s>').append(esc(xmlId(f))).append('</xmlId_s>\n')
        sb.append('\t<defaultValue_s>').append(esc(f.defaultValue == null ? '' : String.valueOf(f.defaultValue))).append('</defaultValue_s>\n')
        sb.append('\t<required_b>').append(bool(f.required)).append('</required_b>\n')
        sb.append('\t<constraints_s>').append(esc(toJson(f.constraints instanceof Map ? f.constraints : [:]))).append('</constraints_s>\n')
        sb.append('\t<properties_s>').append(esc(toJson(f['properties'] instanceof Map ? f['properties'] : [:]))).append('</properties_s>\n')
        sb.append('\t<controlProperties_o item-list="true">\n')
        if (f['properties'] instanceof Map) {
            ((Map) f['properties']).each { pk, pv ->
                if (pk != null && String.valueOf(pk).trim()) {
                    sb.append('\t\t<item><key_s>').append(esc(String.valueOf(pk))).append('</key_s><value_s>').append(esc(pv == null ? '' : String.valueOf(pv))).append('</value_s></item>\n')
                }
            }
        }
        sb.append('\t</controlProperties_o>\n')
        appendStrings(sb, 'allowedTypes_o', 'typeId_s', (List) f.allowedTypes, '\t')
        sb.append('\t<itemMode_s>').append(esc(str(f.itemMode))).append('</itemMode_s>\n')
        sb.append('\t<repoPath_s>').append(esc(str(f.repoPath))).append('</repoPath_s>\n')
        sb.append('\t<options_o item-list="true">\n')
        ((List) (f.options ?: [])).each { o ->
            sb.append('\t\t<item><key_s>').append(esc(str(o.key))).append('</key_s><value_s>').append(esc(str(o.value))).append('</value_s></item>\n')
        }
        sb.append('\t</options_o>\n')
        appendMembers(sb, (List) f.members, '\t')
        sb.append('\t<modelVersion_i>').append((f.version ?: 1) as int).append('</modelVersion_i>\n')
        sb.append('</component>\n')
        return sb.toString()
    }

    static Map fieldFromXml(String xml, String path = null) {
        def r = parse(xml)
        Map f = [
            id          : str(txt(kids(r, "fieldId_s"))),
            label       : str(txt(kids(r, "label_s"))),
            description : txt(kids(r, "description_t")) ?: '',
            help        : txt(kids(r, "help_t")) ?: '',
            primitive   : str(txt(kids(r, "primitive_s"))),
            control     : str(txt(kids(r, "control_s"))),
            defaultValue: txt(kids(r, "defaultValue_s")) ?: '',
            required    : bool(txt(kids(r, "required_b"))),
            constraints : parseJsonMap(txt(kids(r, "constraints_s"))),
            properties  : readControlProperties(r),
            allowedTypes: readStrings(kids(r, 'allowedTypes_o'), 'typeId_s'),
            itemMode    : str(txt(kids(r, "itemMode_s"))),
            repoPath    : str(txt(kids(r, "repoPath_s"))),
            options     : kids(kids(r, "options_o"), "item").collect { [key: str(txt(kids(it, "key_s"))), value: str(txt(kids(it, "value_s")))] },
            members     : readMembers(kids(r, "members_o")),
            version     : (str(txt(kids(r, "modelVersion_i"))) ?: '1') as int,
            path        : path
        ]
        if (!f.primitive && f.control) {
            Map matched = PRIMITIVES.find { k, v -> ((List) v.controls).contains(f.control) }?.value
            f.primitive = matched ? String.valueOf(matched.id) : 'string'
        }
        f.xmlId = xmlId(f)
        f.header = headerInfo(r)
        return f
    }

    static Map readControlProperties(def r) {
        Map out = new LinkedHashMap(parseJsonMap(txt(kids(r, "properties_s"))))
        List items = kids(kids(r, "controlProperties_o"), "item")
        if (items) {
            Map fromRepeat = new LinkedHashMap()
            items.each { it ->
                String k = str(txt(kids(it, "key_s")))
                if (k) fromRepeat[k] = txt(kids(it, "value_s")) ?: ''
            }
            if (fromRepeat) out = fromRepeat
        }
        return out
    }

    // ------------------------------------------------------------------------------------------------ fragment XML

    static String fragmentToXml(Map fr, Map existingHeader = null) {
        String id = str(fr.id)
        StringBuilder sb = new StringBuilder(header(CT_FRAGMENT, slug(id) + '.xml', str(fr.label) ?: id, existingHeader))
        sb.append('\t<fragmentId_s>').append(esc(id)).append('</fragmentId_s>\n')
        sb.append('\t<label_s>').append(esc(str(fr.label))).append('</label_s>\n')
        sb.append('\t<description_t>').append(esc(str(fr.description))).append('</description_t>\n')
        appendMembers(sb, (List) fr.members, '\t')
        sb.append('\t<modelVersion_i>').append((fr.version ?: 1) as int).append('</modelVersion_i>\n')
        sb.append('</component>\n')
        return sb.toString()
    }

    static Map fragmentFromXml(String xml, String path = null) {
        def r = parse(xml)
        return [
            id         : str(txt(kids(r, "fragmentId_s"))),
            label      : str(txt(kids(r, "label_s"))),
            description: txt(kids(r, "description_t")) ?: '',
            members    : readMembers(kids(r, "members_o")),
            version    : (str(txt(kids(r, "modelVersion_i"))) ?: '1') as int,
            path       : path,
            header     : headerInfo(r)
        ]
    }

    // ------------------------------------------------------------------------------------------------ type XML

    static String typeToXml(Map t, Map existingHeader = null) {
        String id = str(t.id)
        StringBuilder sb = new StringBuilder(header(CT_TYPE, slug(id) + '.xml', str(t.label) ?: id, existingHeader))
        sb.append('\t<typeId_s>').append(esc(id)).append('</typeId_s>\n')
        sb.append('\t<label_s>').append(esc(str(t.label))).append('</label_s>\n')
        sb.append('\t<description_t>').append(esc(str(t.description))).append('</description_t>\n')
        sb.append('\t<objectType_s>').append(esc(str(t.objectType) ?: (id.startsWith('/page/') ? 'page' : 'component'))).append('</objectType_s>\n')
        sb.append('\t<previewable_b>').append(t.previewable == null ? true : bool(t.previewable)).append('</previewable_b>\n')
        sb.append('\t<displayTemplate_s>').append(esc(str(t.displayTemplate))).append('</displayTemplate_s>\n')
        sb.append('\t<quickCreate_b>').append(bool(t.quickCreate)).append('</quickCreate_b>\n')
        sb.append('\t<quickCreatePath_s>').append(esc(str(t.quickCreatePath))).append('</quickCreatePath_s>\n')
        sb.append('\t<mergeStrategy_s>').append(esc(str(t.mergeStrategy) ?: 'inherit-levels')).append('</mergeStrategy_s>\n')
        sb.append('\t<imageThumbnail_s>').append(esc(cleanThumbnail(t.imageThumbnail))).append('</imageThumbnail_s>\n')
        sb.append('\t<sections_o item-list="true">\n')
        ((List) (t.sections ?: [])).each { s ->
            sb.append('\t\t<item>\n')
            sb.append('\t\t\t<title_s>').append(esc(str(s.title))).append('</title_s>\n')
            sb.append('\t\t\t<description_t>').append(esc(str(s.description))).append('</description_t>\n')
            if (s.defaultOpen != null) sb.append('\t\t\t<defaultOpen_b>').append(bool(s.defaultOpen) ? 'true' : 'false').append('</defaultOpen_b>\n')
            appendMembers(sb, (List) s.members, '\t\t\t')
            sb.append('\t\t</item>\n')
        }
        sb.append('\t</sections_o>\n')
        if (t.sourceDatasources instanceof List) {
            sb.append('\t<sourceDatasources_s>').append(esc(JSON.writeValueAsString(t.sourceDatasources))).append('</sourceDatasources_s>\n')
        }
        if (str(t.importedFrom)) {
            sb.append('\t<importedFrom_s>').append(esc(str(t.importedFrom))).append('</importedFrom_s>\n')
        }
        sb.append('\t<modelVersion_i>').append((t.version ?: 1) as int).append('</modelVersion_i>\n')
        sb.append('</component>\n')
        return sb.toString()
    }

    static String cleanThumbnail(def v) {
        String thumb = str(v)
        return (thumb == 'undefined' || thumb == 'null') ? '' : thumb
    }

    static List readSourceDatasources(def r) {
        String json = str(txt(kids(r, "sourceDatasources_s")))
        if (!json) return null
        try {
            def v = JSON.readValue(json, List.class)
            return v instanceof List ? v : null
        } catch (Exception ignored) {
            return null
        }
    }

    static Map typeFromXml(String xml, String path = null) {
        def r = parse(xml)
        List sections = []
        kids(kids(r, "sections_o"), "item").each { s ->
            Map storedSection = [title: str(txt(kids(s, "title_s"))), description: txt(kids(s, "description_t")) ?: '', members: readMembers(kids(s, "members_o"))]
            def openNodes = kids(s, "defaultOpen_b")
            if (openNodes && str(txt(openNodes))) storedSection.defaultOpen = bool(txt(openNodes))
            sections << storedSection
        }
        String id = str(txt(kids(r, "typeId_s")))
        return [
            id             : id,
            label          : str(txt(kids(r, "label_s"))),
            description    : txt(kids(r, "description_t")) ?: '',
            objectType     : str(txt(kids(r, "objectType_s"))) ?: (id.startsWith('/page/') ? 'page' : 'component'),
            previewable    : str(txt(kids(r, "previewable_b"))) ? bool(txt(kids(r, "previewable_b"))) : true,
            displayTemplate: str(txt(kids(r, "displayTemplate_s"))),
            quickCreate    : bool(txt(kids(r, "quickCreate_b"))),
            quickCreatePath: str(txt(kids(r, "quickCreatePath_s"))),
            mergeStrategy  : str(txt(kids(r, "mergeStrategy_s"))) ?: 'inherit-levels',
            imageThumbnail : cleanThumbnail(txt(kids(r, "imageThumbnail_s"))),
            sections       : sections,
            version        : (str(txt(kids(r, "modelVersion_i"))) ?: '1') as int,
            sourceDatasources: readSourceDatasources(r),
            importedFrom   : str(txt(kids(r, "importedFrom_s"))),
            path           : path,
            header         : headerInfo(r)
        ]
    }

    // ------------------------------------------------------------------------------------------------ distribution XML

    static String distributionToXml(Map d, Map existingHeader = null) {
        String site = str(d.targetSite)
        StringBuilder sb = new StringBuilder(header(CT_DISTRIBUTION, slug(site) + '.xml', 'Distribution to ' + site, existingHeader))
        sb.append('\t<targetSite_s>').append(esc(site)).append('</targetSite_s>\n')
        sb.append('\t<lastPush_dt>').append(esc(str(d.lastPush))).append('</lastPush_dt>\n')
        sb.append('\t<files_o item-list="true">\n')
        ((List) (d.files ?: [])).each { f ->
            sb.append('\t\t<item>\n')
            sb.append('\t\t\t<kind_s>').append(esc(str(f.kind) ?: 'form-definition')).append('</kind_s>\n')
            sb.append('\t\t\t<typeId_s>').append(esc(str(f.typeId))).append('</typeId_s>\n')
            sb.append('\t\t\t<path_s>').append(esc(str(f.path))).append('</path_s>\n')
            sb.append('\t\t\t<fingerprint_s>').append(esc(str(f.fingerprint))).append('</fingerprint_s>\n')
            sb.append('\t\t\t<modelVersion_i>').append((f.modelVersion ?: 1) as int).append('</modelVersion_i>\n')
            sb.append('\t\t\t<pushedAt_dt>').append(esc(str(f.pushedAt))).append('</pushedAt_dt>\n')
            sb.append('\t\t\t<pushedBy_s>').append(esc(str(f.pushedBy))).append('</pushedBy_s>\n')
            sb.append('\t\t</item>\n')
        }
        sb.append('\t</files_o>\n')
        sb.append('</component>\n')
        return sb.toString()
    }

    static Map distributionFromXml(String xml, String path = null) {
        def r = parse(xml)
        List files = []
        kids(kids(r, "files_o"), "item").each { f ->
            files << [
                kind        : str(txt(kids(f, "kind_s"))) ?: 'form-definition',
                typeId      : str(txt(kids(f, "typeId_s"))),
                path        : str(txt(kids(f, "path_s"))),
                fingerprint : str(txt(kids(f, "fingerprint_s"))),
                modelVersion: (str(txt(kids(f, "modelVersion_i"))) ?: '1') as int,
                pushedAt    : str(txt(kids(f, "pushedAt_dt"))),
                pushedBy    : str(txt(kids(f, "pushedBy_s")))
            ]
        }
        return [targetSite: str(txt(kids(r, "targetSite_s"))), lastPush: str(txt(kids(r, "lastPush_dt"))), files: files, path: path, header: headerInfo(r)]
    }

    // ------------------------------------------------------------------------------------------------ normalize input

    static List normalizeMembers(def members) {
        List out = []
        if (members instanceof List) {
            members.each { m ->
                if (m instanceof Map) {
                    String ref = str(m.ref)
                    String kind = str(m.kind) ?: 'field'
                    if (ref && kind in ['field', 'fragment']) {
                        Map entry = [kind: kind, ref: ref]
                        if (kind == 'field' && str(m.control)) {
                            entry.control = str(m.control)
                            if (m.controlProperties instanceof Map && !((Map) m.controlProperties).isEmpty()) {
                                entry.controlProperties = new LinkedHashMap((Map) m.controlProperties)
                            }
                        }
                        if (kind == 'field' && m.overrides instanceof Map && !((Map) m.overrides).isEmpty()) {
                            entry.overrides = new LinkedHashMap((Map) m.overrides)
                        }
                        out << entry
                    }
                }
            }
        }
        return out
    }

    static Map normalizeField(Map input) {
        Map c = input.constraints instanceof Map ? new LinkedHashMap(input.constraints) : [:]
        Map p = input['properties'] instanceof Map ? new LinkedHashMap(input['properties']) : [:]
        List options = []
        if (input.options instanceof List) {
            input.options.each { o ->
                if (o instanceof Map && (str(o.key) || str(o.value))) {
                    options << [key: str(o.key), value: str(o.value)]
                }
            }
        }
        List allowed = []
        if (input.allowedTypes instanceof List) {
            input.allowedTypes.each { if (str(it)) allowed << str(it) }
        }
        return [
            id          : str(input.id),
            label       : str(input.label),
            description : input.description == null ? '' : String.valueOf(input.description),
            help        : input.help == null ? '' : String.valueOf(input.help),
            primitive   : str(input.primitive),
            control     : str(input.control),
            defaultValue: input.defaultValue == null ? '' : String.valueOf(input.defaultValue),
            required    : bool(input.required),
            constraints : c,
            properties  : p,
            allowedTypes: allowed.unique(),
            itemMode    : str(input.itemMode),
            repoPath    : str(input.repoPath),
            options     : options,
            members     : normalizeMembers(input.members)
        ]
    }

    static Map normalizeFragment(Map input) {
        return [id: str(input.id), label: str(input.label), description: input.description == null ? '' : String.valueOf(input.description),
                members: normalizeMembers(input.members)]
    }

    static Map normalizeType(Map input) {
        List sections = []
        if (input.sections instanceof List) {
            input.sections.each { s ->
                if (s instanceof Map) {
                    Map normalizedSection = [title: str(s.title) ?: 'Section', description: s.description == null ? '' : String.valueOf(s.description),
                                 members: normalizeMembers(s.members)]
                    if (s.defaultOpen != null) normalizedSection.defaultOpen = bool(s.defaultOpen)
                    sections << normalizedSection
                }
            }
        }
        String id = str(input.id)
        Map out = [
            id             : id,
            label          : str(input.label),
            description    : input.description == null ? '' : String.valueOf(input.description),
            objectType     : str(input.objectType) ?: (id.startsWith('/component/') ? 'component' : 'page'),
            previewable    : input.previewable == null ? true : bool(input.previewable),
            displayTemplate: str(input.displayTemplate),
            quickCreate    : bool(input.quickCreate),
            quickCreatePath: str(input.quickCreatePath),
            mergeStrategy  : str(input.mergeStrategy) ?: 'inherit-levels',
            imageThumbnail : cleanThumbnail(input.imageThumbnail),
            sections       : sections
        ]
        if (input.sourceDatasources instanceof List) {
            out.sourceDatasources = input.sourceDatasources
        }
        return out
    }

    // ------------------------------------------------------------------------------------------------ validation of definitions

    static List<String> validateFieldDefinition(Map f) {
        List<String> errors = []
        String id = str(f.id)
        if (!(id in UNSUFFIXED_IDS) && !id.matches('^[a-zA-Z][a-zA-Z0-9_-]*$')) {
            errors << "Field id '${id}' must start with a lowercase letter and contain only letters and digits.".toString()
        }
        KNOWN_SUFFIXES.each { s ->
            if (id.length() > s.length() && id.endsWith(s) && !(id in UNSUFFIXED_IDS)) {
                errors << "Field id '${id}' must not include the suffix '${s}'. The tool adds it from the primitive.".toString()
            }
        }
        if (!str(f.label)) {
            errors << "Field '${id}' needs a label.".toString()
        }
        Map p = PRIMITIVES[str(f.primitive)]
        if (!p) {
            errors << "Field '${id}' has unknown primitive '${str(f.primitive)}'.".toString()
        } else if (!(str(f.control) in (List) p.controls) && !(str(f.control) in ['file-name'])) {
            errors << "Control '${str(f.control)}' cannot be used with primitive '${str(f.primitive)}' (allowed: ${((List) p.controls).join(', ')}).".toString()
        }
        if (str(f.control) == 'node-selector' && !((List) (f.allowedTypes ?: [])) && !str(f['properties']?.itemManager)) {
            errors << "Node selector '${id}' must name at least one allowed content type.".toString()
        }
        ((List) (f.allowedTypes ?: [])).each { t ->
            if (!str(t).matches('^/[a-z0-9].*')) {
                errors << "Allowed type '${t}' on '${id}' must start with /page/ or /component/.".toString()
            }
        }
        if (str(f.control) == 'repeat' && !((List) (f.members ?: []))) {
            errors << "Repeat group '${id}' must contain at least one field or fragment.".toString()
        }
        if (str(f.control) != 'repeat' && ((List) (f.members ?: []))) {
            errors << "Only repeat groups can contain members ('${id}' is ${str(f.control)}).".toString()
        }
        String pattern = str(((Map) (f.constraints ?: [:])).pattern)
        if (pattern) {
            try {
                java.util.regex.Pattern.compile(pattern)
            } catch (Exception e) {
                errors << "Field '${id}' has an invalid match pattern: ${e.message}".toString()
            }
        }
        return errors
    }

    static List<String> validateFragmentDefinition(Map fr) {
        List<String> errors = []
        if (!str(fr.id).matches('^[a-zA-Z][a-zA-Z0-9_-]*$')) {
            errors << "Fragment id '${str(fr.id)}' must start with a letter and contain only letters, digits, '-' and '_'.".toString()
        }
        if (!str(fr.label)) {
            errors << "Fragment '${str(fr.id)}' needs a label.".toString()
        }
        return errors
    }

    static List<String> validateTypeDefinition(Map t) {
        List<String> errors = []
        String id = str(t.id)
        if (!id.matches(TYPE_ID_PATTERN)) {
            errors << "Type id '${id}' must look like /page/name or /component/name (lowercase).".toString()
        }
        if (!str(t.label)) {
            errors << "Type '${id}' needs a label.".toString()
        }
        if (!(str(t.objectType) in ['page', 'component'])) {
            errors << "Type '${id}' objectType must be page or component.".toString()
        }
        if (!((List) (t.sections ?: []))) {
            errors << "Type '${id}' needs at least one section.".toString()
        }
        return errors
    }

    // ------------------------------------------------------------------------------------------------ flatten

    static Map issue(String level, String code, String message, Map extra = [:]) {
        Map m = [level: level, code: code, message: message]
        m.putAll(extra)
        return m
    }

    /**
     * Expands a list of members into leaf fields, in order, flattening fragments and descending into repeat groups.
     * Returns [nodes: [...], issues: [...]].
     * node: [field, xmlId, path:[labels], fragments:[ids], repeatChildren:[nodes] or null]
     */
    static Map expandMembers(List members, Map model, List<String> path, List<String> fragmentStack, List<String> repeatStack) {
        List nodes = []
        List issues = []
        (members ?: []).each { m ->
            String kind = str(m.kind) ?: 'field'
            String ref = str(m.ref)
            if (kind == 'fragment') {
                Map fr = model.fragments[ref]
                if (!fr) {
                    issues << issue('error', 'missing-fragment', "Fragment '${ref}' does not exist (referenced from ${path.join(' > ')}).".toString(), [path: path + ["fragment ${ref}".toString()]])
                    return
                }
                if (fragmentStack.contains(ref)) {
                    List chain = fragmentStack.subList(fragmentStack.indexOf(ref), fragmentStack.size()) + [ref]
                    issues << issue('error', 'fragment-cycle', "Fragment cycle: ${chain.join(' > ')}.".toString(), [chain: chain])
                    return
                }
                Map sub = expandMembers((List) fr.members, model, path + ["fragment ${ref}".toString()], fragmentStack + [ref], repeatStack)
                sub.nodes.each { n -> n.fragments = [ref] + ((List) (n.fragments ?: [])) }
                nodes.addAll(sub.nodes)
                issues.addAll(sub.issues)
            } else {
                Map f = model.fields[ref]
                if (!f) {
                    issues << issue('error', 'missing-field', "Field '${ref}' does not exist (referenced from ${path.join(' > ')}).".toString(), [path: path + [ref]])
                    return
                }
                Map effField = f
                Map ov = m.overrides instanceof Map ? (Map) m.overrides : [:]
                String ctrlOverride = str(ov.control) ?: str(m.control)
                boolean copied = false
                if (ctrlOverride && ctrlOverride != str(f.control)) {
                    // Imported placements may keep a control that is not compatible with the library primitive
                    // (for example an rte placement of a field whose canonical control is input); the placement
                    // keeps its own original element name through overrides.xmlId.
                    effField = new LinkedHashMap(f)
                    copied = true
                    effField.control = ctrlOverride
                    if (m.controlProperties instanceof Map && !((Map) m.controlProperties).isEmpty()) {
                        Map mp = new LinkedHashMap((Map) (f['properties'] ?: [:]))
                        mp.putAll((Map) m.controlProperties)
                        effField['properties'] = mp
                    }
                }
                if (!ov.isEmpty()) {
                    if (!copied) {
                        effField = new LinkedHashMap(f)
                        copied = true
                    }
                    ['label', 'description', 'help', 'defaultValue', 'itemMode'].each { k ->
                        if (ov.containsKey(k) && ov[k] != null) {
                            effField[k] = ov[k]
                        }
                    }
                    if (ov.containsKey('required') && ov.required != null) {
                        effField.required = bool(ov.required)
                    }
                    if (ov['properties'] instanceof Map) {
                        Map mp = new LinkedHashMap((Map) (effField['properties'] ?: [:]))
                        ((Map) ov['properties']).each { k, v ->
                            if (v == null) mp.remove(k) else mp[k] = v
                        }
                        effField['properties'] = mp
                    }
                    if (ov.constraints instanceof Map) {
                        Map mc = new LinkedHashMap((Map) (effField.constraints ?: [:]))
                        ((Map) ov.constraints).each { k, v ->
                            if (v == null) mc.remove(k) else mc[k] = v
                        }
                        effField.constraints = mc
                    }
                    if (ov.allowedTypes instanceof List) {
                        effField.allowedTypes = new ArrayList((List) ov.allowedTypes)
                    }
                    if (ov.options instanceof List) {
                        effField.options = new ArrayList((List) ov.options)
                    }
                }
                String nodeXmlId = str(ov.xmlId) ?: xmlId(f)
                Map node = [field: effField, xmlId: nodeXmlId, controlOverride: (ctrlOverride && ctrlOverride != str(f.control)) ? ctrlOverride : null,
                            overrides: ov.isEmpty() ? null : ov, path: path + [ref], fragments: [], repeatChildren: null]
                boolean effRepeat = str(effField.control) == 'repeat'
                if (effRepeat) {
                    if (repeatStack.contains(ref)) {
                        List chain = repeatStack.subList(repeatStack.indexOf(ref), repeatStack.size()) + [ref]
                        issues << issue('error', 'repeat-cycle', "Repeat group cycle: ${chain.join(' > ')}." .toString(), [chain: chain])
                    } else {
                        List childMembers = (ov.members instanceof List) ? (List) ov.members : (List) (f.members ?: [])
                        Map childOv = ov.children instanceof Map ? (Map) ov.children : [:]
                        if (!childOv.isEmpty()) {
                            childMembers = childMembers.collect { cm ->
                                Map c = new LinkedHashMap((Map) cm)
                                def extra = childOv[str(cm.ref)]
                                if (extra instanceof Map) {
                                    Map mergedOv = new LinkedHashMap(c.overrides instanceof Map ? (Map) c.overrides : [:])
                                    mergedOv.putAll((Map) extra)
                                    c.overrides = mergedOv
                                }
                                return c
                            }
                        }
                        Map sub = expandMembers(childMembers, model, path + ["repeat ${ref}".toString()], fragmentStack, repeatStack + [ref])
                        node.repeatChildren = sub.nodes
                        issues.addAll(sub.issues)
                    }
                }
                nodes << node
            }
        }
        return [nodes: nodes, issues: issues]
    }

    /** Flattens one type. Returns [sections:[[title, description, nodes]], issues, fieldsByXmlId]. */
    static Map flattenType(Map type, Map model) {
        List sections = []
        List issues = []
        ((List) (type.sections ?: [])).each { s ->
            Map sub = expandMembers((List) s.members, model, ["type ${str(type.id)}".toString(), "section ${str(s.title)}".toString()], [], [])
            Map flatSection = [title: str(s.title), description: str(s.description), members: s.members, nodes: sub.nodes]
            if (s.defaultOpen != null) flatSection.defaultOpen = bool(s.defaultOpen)
            sections << flatSection
            issues.addAll(sub.issues)
        }
        // duplicates across the whole type, repeat children included
        Map<String, List> seen = new LinkedHashMap<>()
        // Each repeat group starts its own namespace: its items are separate nodes in the content XML.
        Closure collectScope
        collectScope = { List nodes, String scope ->
            nodes.each { n ->
                String key = scope + '|' + n.xmlId
                if (!seen[key]) {
                    seen[key] = []
                }
                seen[key] << n.path
                if (n.repeatChildren) {
                    collectScope(n.repeatChildren, scope + '/' + n.xmlId + '#' + System.identityHashCode(n))
                }
            }
        }
        sections.each { collectScope(it.nodes, '') }
        seen.each { key, paths ->
            if (paths.size() > 1) {
                String where = paths.collect { (it as List).join(' > ') }.join('  |  ')
                String xmlId = key.substring(key.indexOf('|') + 1)
                issues << issue('error', 'duplicate-field', "Field '${xmlId}' appears ${paths.size()} times in ${str(type.id)}: ${where}".toString(), [xmlId: xmlId, paths: paths])
            }
        }
        return [sections: sections, issues: issues, fieldsByXmlId: seen]
    }

    /** Validates the whole model. Returns [ok, issues, types: [typeId: [ok, issues]]]. */
    static Map validateModel(Map model) {
        List issues = []
        model.fields.each { id, f ->
            validateFieldDefinition(f).each { issues << issue('error', 'field-definition', it, [kind: 'field', id: id]) }
            ((List) (f.allowedTypes ?: [])).each { t ->
                if (!model.types[t]) {
                    issues << issue('warning', 'external-allowed-type', "Field '${id}' allows type '${t}', which is not managed by Content Model Manager.".toString(), [kind: 'field', id: id])
                }
            }
            if (str(f.control) == 'repeat') {
                Map sub = expandMembers((List) f.members, model, ["repeat ${id}".toString()], [], [id])
                issues.addAll(sub.issues)
            }
        }
        model.fragments.each { id, fr ->
            validateFragmentDefinition(fr).each { issues << issue('error', 'fragment-definition', it, [kind: 'fragment', id: id]) }
            Map sub = expandMembers([[kind: 'fragment', ref: id]], model, [], [], [])
            issues.addAll(sub.issues)
        }
        Map types = [:]
        model.types.each { id, t ->
            List ti = []
            validateTypeDefinition(t).each { ti << issue('error', 'type-definition', it, [kind: 'type', id: id]) }
            ti.addAll(flattenType(t, model).issues)
            types[id] = [ok: !ti.any { it.level == 'error' }, issues: ti]
            issues.addAll(ti)
        }
        List unique = []
        Set keys = new HashSet()
        issues.each { i ->
            String k = "${i.code}|${i.message}".toString()
            if (keys.add(k)) {
                unique << i
            }
        }
        return [ok: !unique.any { it.level == 'error' }, issues: unique, types: types]
    }

    // ------------------------------------------------------------------------------------------------ where-used

    /** Where a field or fragment is used, directly and through fragments and repeat groups at any depth. */
    static Map whereUsed(String kind, String id, Map model) {
        List directFragments = []
        List directTypes = []
        List directRepeats = []
        model.fragments.each { fid, fr ->
            if (((List) fr.members).any { str(it.kind) == kind && str(it.ref) == id }) {
                directFragments << fid
            }
        }
        model.fields.each { fid, f ->
            if (str(f.control) == 'repeat' && ((List) (f.members ?: [])).any { str(it.kind) == kind && str(it.ref) == id }) {
                directRepeats << fid
            }
        }
        model.types.each { tid, t ->
            if (((List) t.sections).any { s -> ((List) s.members).any { str(it.kind) == kind && str(it.ref) == id } }) {
                directTypes << tid
            }
        }
        Set<String> allFragments = new LinkedHashSet<>(directFragments)
        Set<String> allRepeats = new LinkedHashSet<>(directRepeats)
        boolean grew = true
        while (grew) {
            grew = false
            model.fragments.each { fid, fr ->
                if (!allFragments.contains(fid) && ((List) fr.members).any { m ->
                    (str(m.kind) == 'fragment' && allFragments.contains(str(m.ref))) || (str(m.kind) == 'field' && allRepeats.contains(str(m.ref)))
                }) {
                    allFragments << fid
                    grew = true
                }
            }
            model.fields.each { fid, f ->
                if (str(f.control) == 'repeat' && !allRepeats.contains(fid) && ((List) (f.members ?: [])).any { m ->
                    (str(m.kind) == 'fragment' && allFragments.contains(str(m.ref))) || (str(m.kind) == 'field' && allRepeats.contains(str(m.ref)))
                }) {
                    allRepeats << fid
                    grew = true
                }
            }
        }
        Set<String> allTypes = new LinkedHashSet<>(directTypes)
        model.types.each { tid, t ->
            boolean hit = ((List) t.sections).any { s ->
                ((List) s.members).any { m ->
                    (str(m.kind) == 'fragment' && allFragments.contains(str(m.ref))) || (str(m.kind) == 'field' && allRepeats.contains(str(m.ref)))
                }
            }
            if (hit) {
                allTypes << tid
            }
        }
        Map pathsByType = [:]
        allTypes.each { tid ->
            List paths = []
            Map flat = flattenType(model.types[tid], model)
            Closure walk
            walk = { List nodes ->
                nodes.each { n ->
                    if (kind == 'field' && str(n.field.id) == id) {
                        paths << n.path
                    }
                    if (kind == 'fragment' && ((List) (n.fragments ?: [])).contains(id)) {
                        paths << n.path
                    }
                    if (n.repeatChildren) {
                        walk(n.repeatChildren)
                    }
                }
            }
            flat.sections.each { walk(it.nodes) }
            pathsByType[tid] = paths.unique()
        }
        return [kind: kind, id: id, directFragments: directFragments, directRepeats: directRepeats, directTypes: directTypes,
                fragments: allFragments as List, repeats: allRepeats as List, types: allTypes as List, pathsByType: pathsByType]
    }

    // ------------------------------------------------------------------------------------------------ dependencies

    /** Types referenced by a type through node selectors (including inside repeats and fragments). */
    static List<String> referencedTypes(String typeId, Map model) {
        Map t = model.types[typeId]
        if (!t) {
            return []
        }
        Set<String> refs = new LinkedHashSet<>()
        Map flat = flattenType(t, model)
        Closure walk
        walk = { List nodes ->
            nodes.each { n ->
                if (str(n.field.control) == 'node-selector') {
                    ((List) (n.field.allowedTypes ?: [])).each { refs << str(it) }
                }
                if (n.repeatChildren) {
                    walk(n.repeatChildren)
                }
            }
        }
        flat.sections.each { walk(it.nodes) }
        return refs as List
    }

    /** Datasources a field needs in a generated form. */
    static List<Map> datasourcesFor(Map f) {
        String control = str(f.control)
        String id = str(f.id)
        List<Map> out = []
        if (control == 'node-selector') {
            String mode = str(f.itemMode) ?: 'shared'
            String repo = str(f.repoPath) ?: '/site/components'
            List allowed = (List) (f.allowedTypes ?: [])
            if (mode == 'embedded' && allowed.size() == 1) {
                out << [type: 'embedded-content', id: "${id}-embedded".toString(), title: "${str(f.label)} (embedded)".toString(),
                        properties: [[name: 'contentType', value: allowed[0], type: 'string']]]
            } else if (mode == 'embedded' || mode == 'both') {
                out << [type: 'components', id: "${id}-components".toString(), title: "${str(f.label)} (components)".toString(),
                        properties: [
                            [name: 'allowShared', value: mode == 'both' ? 'true' : 'false', type: 'boolean'],
                            [name: 'allowEmbedded', value: 'true', type: 'boolean'],
                            [name: 'enableBrowse', value: 'true', type: 'boolean'],
                            [name: 'enableSearch', value: 'true', type: 'boolean'],
                            [name: 'baseRepoPath', value: repo, type: 'string'],
                            [name: 'baseBrowsePath', value: repo, type: 'string'],
                            [name: 'contentTypes', value: allowed.join(','), type: 'contentTypes'],
                            [name: 'tags', value: '', type: 'string']
                        ]]
            } else {
                out << [type: 'shared-content', id: "${id}-shared".toString(), title: "${str(f.label)} (shared)".toString(),
                        properties: [
                            [name: 'repoPath', value: repo, type: 'undefined'],
                            [name: 'browsePath', value: '', type: 'undefined'],
                            [name: 'type', value: allowed.size() == 1 ? allowed[0] : '', type: 'undefined'],
                            [name: 'enableCreateNew', value: 'true', type: 'boolean'],
                            [name: 'enableBrowseExisting', value: 'true', type: 'boolean'],
                            [name: 'enableSearchExisting', value: 'true', type: 'boolean']
                        ]]
            }
        } else if (control == 'dropdown' || control == 'checkbox-group') {
            List opts = ((List) (f.options ?: [])).collect { [key: str(it.key), value: str(it.value)] }
            out << [type: 'key-value-list', id: "${id}-options".toString(), title: "${str(f.label)} (options)".toString(),
                    properties: [
                        [name: 'dataType', value: '[{"value":"value","label":"","selected":false},{"value":"value_s","label":"String","selected":true},{"value":"value_i","label":"Integer","selected":false},{"value":"value_f","label":"Float","selected":false},{"value":"value_dt","label":"Date","selected":false},{"value":"value_html","label":"HTML","selected":false}]', type: 'undefined'],
                        [name: 'options', value: toJson(opts), type: 'undefined'],
                        [name: 'showkeys', value: '', type: 'undefined']
                    ]]
        } else if (control == 'image-picker' || control == 'rte') {
            List<Map> images = []
            images << [type: 'img-desktop-upload', id: 'cm-upload-images', title: 'Upload Images',
                    properties: [[name: 'repoPath', value: '/static-assets/item/images/{yyyy}/{mm}/{dd}/', type: 'string']]]
            images << [type: 'img-repository-upload', id: 'cm-existing-images', title: 'Existing Images',
                    properties: [[name: 'repoPath', value: '/static-assets/images/', type: 'string']]]
            List<String> wanted = str(f['properties']?.imageManager).split(',').collect { it.trim() }.findAll { it }
            images.each { image -> if (wanted.contains(str(image.id))) out << image }
        } else if (control == 'video-picker' || control == 'transcoded-video-picker') {
            out << [type: 'video-desktop-upload', id: 'cm-upload-videos', title: 'Upload Videos',
                    properties: [[name: 'repoPath', value: '/static-assets/item/videos/{yyyy}/{mm}/{dd}/', type: 'string']]]
            out << [type: 'video-browse-repo', id: 'cm-existing-videos', title: 'Existing Videos',
                    properties: [[name: 'repoPath', value: '/static-assets/videos/', type: 'string']]]
        }
        return out
    }

    /**
     * Dependency closure of the selected types. Returns [types, fragments, fields, datasources, externalTypes, issues].
     */
    static Map dependencyClosure(List<String> selected, Map model) {
        Set<String> types = new LinkedHashSet<>()
        Set<String> external = new LinkedHashSet<>()
        List issues = []
        Deque<String> queue = new ArrayDeque<>(selected ?: [])
        while (!queue.isEmpty()) {
            String t = queue.poll()
            if (types.contains(t) || external.contains(t)) {
                continue
            }
            if (!model.types[t]) {
                external << t
                continue
            }
            types << t
            referencedTypes(t, model).each { r -> if (!types.contains(r)) queue.add(r) }
        }
        Set<String> fields = new LinkedHashSet<>()
        Set<String> fragments = new LinkedHashSet<>()
        types.each { tid ->
            Map flat = flattenType(model.types[tid], model)
            Closure walk
            walk = { List nodes ->
                nodes.each { n ->
                    fields << str(n.field.id)
                    ((List) (n.fragments ?: [])).each { fragments << it }
                    if (n.repeatChildren) {
                        walk(n.repeatChildren)
                    }
                }
            }
            flat.sections.each { walk(it.nodes) }
            flat.issues.findAll { it.level == 'error' }.each { issues << it }
        }
        List datasources = []
        fields.each { fid ->
            Map f = model.fields[fid]
            if (f) {
                datasources.addAll(datasourcesFor(f))
            }
        }
        return [types: types as List, externalTypes: external as List, fragments: fragments as List, fields: fields as List,
                datasources: datasources.unique { it.id }, issues: issues]
    }

    // ------------------------------------------------------------------------------------------------ generation

    private static void prop(StringBuilder sb, String indent, String name, def value, String type) {
        sb.append(indent).append('<property>\n')
        sb.append(indent).append('\t<name>').append(esc(name)).append('</name>\n')
        sb.append(indent).append('\t<value>').append(esc(value == null ? '' : String.valueOf(value))).append('</value>\n')
        sb.append(indent).append('\t<type>').append(esc(type)).append('</type>\n')
        sb.append(indent).append('</property>\n')
    }

    private static void constraint(StringBuilder sb, String indent, String name, def value, String type) {
        sb.append(indent).append('<constraint>\n')
        sb.append(indent).append('\t<name>').append(esc(name)).append('</name>\n')
        sb.append(indent).append('\t<value>').append(esc(value == null ? '' : String.valueOf(value))).append('</value>\n')
        sb.append(indent).append('\t<type>').append(esc(type)).append('</type>\n')
        sb.append(indent).append('</constraint>\n')
    }

    private static String bstr(def v, String dflt = '') {
        if (v == null || str(v) == '') {
            return dflt
        }
        return bool(v) ? 'true' : 'false'
    }

    static void appendField(StringBuilder sb, Map node, String indent, Set<String> dsIds) {
        Map f = node.field
        String control = str(f.control)
        Map c = (Map) (f.constraints ?: [:])
        Map p = (Map) (f['properties'] ?: [:])
        String id = node.xmlId
        sb.append(indent).append('<field>\n')
        sb.append(indent).append('\t<type>').append(esc(control)).append('</type>\n')
        sb.append(indent).append('\t<id>').append(esc(id)).append('</id>\n')
        sb.append(indent).append('\t<iceId/>\n')
        sb.append(indent).append('\t<title>').append(esc(str(f.label))).append('</title>\n')
        sb.append(indent).append('\t<description>').append(esc(str(f.description))).append('</description>\n')
        if (control != 'repeat') {
            sb.append(indent).append('\t<defaultValue>').append(esc(f.defaultValue == null ? '' : String.valueOf(f.defaultValue))).append('</defaultValue>\n')
        }
        sb.append(indent).append('\t<help>').append(esc(str(f.help))).append('</help>\n')
        sb.append(indent).append('\t<properties>\n')
        String pi = indent + '\t\t'
        switch (control) {
            case 'file-name':
                prop(sb, pi, 'size', str(p.size) ?: '50', 'int')
                prop(sb, pi, 'maxlength', str(p.maxlength) ?: str(c.maxLength) ?: '50', 'int')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                if (p.allowEditWithoutWarning != null) prop(sb, pi, 'allowEditWithoutWarning', bstr(p.allowEditWithoutWarning), 'boolean')
                break
            case 'auto-filename':
                break
            case 'input':
            case 'internal-name':
                prop(sb, pi, 'size', str(p.size) ?: '50', 'int')
                prop(sb, pi, 'maxlength', str(p.maxlength) ?: str(c.maxLength) ?: '50', 'int')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                prop(sb, pi, 'tokenize', p.tokenize != null ? bstr(p.tokenize) : (str(f.primitive) == 'text' ? 'true' : 'false'), 'boolean')
                if (p.escapeContent != null) prop(sb, pi, 'escapeContent', bstr(p.escapeContent), 'boolean')
                break
            case 'input-email':
            case 'input-link':
            case 'input-phone':
                prop(sb, pi, 'maxlength', str(p.maxlength) ?: str(c.maxLength) ?: '50', 'int')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                prop(sb, pi, 'tokenized', bstr(p.tokenized, 'false'), 'boolean')
                prop(sb, pi, 'escapeContent', bstr(p.escapeContent, 'false'), 'boolean')
                break
            case 'textarea':
                prop(sb, pi, 'cols', str(p.cols) ?: '50', 'int')
                prop(sb, pi, 'rows', str(p.rows) ?: '5', 'int')
                prop(sb, pi, 'maxlength', str(p.maxlength) ?: str(c.maxLength) ?: '100000', 'int')
                prop(sb, pi, 'allowResize', bstr(p.allowResize, 'true'), 'boolean')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                prop(sb, pi, 'escapeContent', bstr(p.escapeContent, 'false'), 'boolean')
                break
            case 'rte':
                prop(sb, pi, 'height', str(p.height), 'int')
                if (str(p.maxlength)) prop(sb, pi, 'maxlength', str(p.maxlength), 'int')
                if (p.autoGrow != null) prop(sb, pi, 'autoGrow', bstr(p.autoGrow), 'boolean')
                if (p.enableSpellCheck != null) prop(sb, pi, 'enableSpellCheck', bstr(p.enableSpellCheck, 'true'), 'boolean')
                prop(sb, pi, 'forceRootBlockPTag', bstr(p.forceRootBlockPTag, 'true'), 'boolean')
                prop(sb, pi, 'forcePTags', bstr(p.forcePTags, 'true'), 'boolean')
                prop(sb, pi, 'forceBRTags', bstr(p.forceBRTags, 'false'), 'boolean')
                prop(sb, pi, 'supportedChannels', '', 'supportedChannels')
                prop(sb, pi, 'rteConfiguration', str(p.rteConfiguration) ?: 'generic', 'string')
                if (p.imageManager != null) prop(sb, pi, 'imageManager', str(p.imageManager), 'datasource:image')
                prop(sb, pi, 'videoManager', str(p.videoManager), 'datasource:video')
                if (str(p.audioManager)) prop(sb, pi, 'audioManager', str(p.audioManager), 'datasource:audio')
                if (str(p.fileManager)) prop(sb, pi, 'fileManager', str(p.fileManager), 'datasource:item')
                if (p.addMedia != null) prop(sb, pi, 'addMedia', bstr(p.addMedia, 'true'), 'boolean')
                str(p.imageManager).split(',').collect { it.trim() }.findAll { it in ['cm-upload-images', 'cm-existing-images'] }.each { dsIds << it }
                break
            case 'checkbox':
            case 'disabled':
            case 'forcehttps':
            case 'page-nav-order':
            case 'locale-selector':
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                break
            case 'checkbox-group':
                prop(sb, pi, 'datasource', str(p.datasource) ?: "${str(f.id)}-options".toString(), 'datasource:item:singleSelection')
                prop(sb, pi, 'selectAll', bstr(p.selectAll, 'false'), 'boolean')
                prop(sb, pi, 'listDirection', str(p.listDirection) ?: 'horizontal', 'string')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                if (!str(p.datasource)) dsIds << "${str(f.id)}-options".toString()
                break
            case 'numeric-input':
                prop(sb, pi, 'size', str(p.size) ?: '50', 'int')
                prop(sb, pi, 'maxValue', str(p.maxValue) ?: str(c['max']), 'int')
                prop(sb, pi, 'minValue', str(p.minValue) ?: str(c['min']), 'int')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                prop(sb, pi, 'tokenize', bstr(p.tokenize, 'false'), 'boolean')
                break
            case 'date-time':
            case 'expired-date':
                prop(sb, pi, 'showDate', bstr(p.showDate, 'true'), 'boolean')
                prop(sb, pi, 'showTime', bstr(p.showTime, 'false'), 'boolean')
                prop(sb, pi, 'showClear', bstr(p.showClear, 'false'), 'boolean')
                prop(sb, pi, 'showNowLink', bstr(p.showNowLink, 'false'), 'boolean')
                prop(sb, pi, 'populate', bstr(p.populate, 'true'), 'boolean')
                prop(sb, pi, 'allowPastDate', bstr(p.allowPastDate, 'false'), 'boolean')
                prop(sb, pi, 'populateDateExp', str(p.populateDateExp) ?: 'now', 'date-time-expression-input')
                prop(sb, pi, 'useCustomTimezone', bstr(p.useCustomTimezone, 'false'), 'boolean')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                prop(sb, pi, 'readonlyEdit', bstr(p.readonlyEdit, 'false'), 'boolean')
                break
            case 'time':
                prop(sb, pi, 'showClear', bstr(p.showClear, 'false'), 'boolean')
                prop(sb, pi, 'showNowLink', bstr(p.showNowLink, 'false'), 'boolean')
                prop(sb, pi, 'populate', bstr(p.populate, 'true'), 'boolean')
                prop(sb, pi, 'populateDateExp', str(p.populateDateExp) ?: 'now', 'date-time-expression-input')
                prop(sb, pi, 'useCustomTimezone', bstr(p.useCustomTimezone, 'false'), 'boolean')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                prop(sb, pi, 'readonlyEdit', bstr(p.readonlyEdit, 'false'), 'boolean')
                break
            case 'dropdown':
                prop(sb, pi, 'datasource', str(p.datasource) ?: "${str(f.id)}-options".toString(), 'datasource:item')
                prop(sb, pi, 'emptyvalue', bstr(p.emptyvalue, 'true'), 'boolean')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                if (!str(p.datasource)) dsIds << "${str(f.id)}-options".toString()
                break
            case 'image-picker':
                prop(sb, pi, 'width', str(p.width) ?: '{ "exact":"", "min":"", "max":"" }', 'range')
                prop(sb, pi, 'height', str(p.height) ?: '{ "exact":"", "min":"", "max":"" }', 'range')
                prop(sb, pi, 'thumbnailWidth', str(p.thumbnailWidth), 'int')
                prop(sb, pi, 'thumbnailHeight', str(p.thumbnailHeight), 'int')
                if (p.imageManager != null) prop(sb, pi, 'imageManager', str(p.imageManager), 'datasource:image')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                str(p.imageManager).split(',').collect { it.trim() }.findAll { it in ['cm-upload-images', 'cm-existing-images'] }.each { dsIds << it }
                break
            case 'video-picker':
            case 'transcoded-video-picker':
                prop(sb, pi, 'videoManager', str(p.videoManager) ?: 'cm-upload-videos,cm-existing-videos', control == 'transcoded-video-picker' ? 'datasource:transcoded-video' : 'datasource:video')
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                if (!str(p.videoManager)) dsIds << 'cm-upload-videos' << 'cm-existing-videos'
                break
            case 'aws-file-upload':
                prop(sb, pi, 'profile_id', str(p.profile_id) ?: 's3-default', 'string')
                break
            case 'label':
                prop(sb, pi, 'text', str(p.text), 'rte')
                break
            case 'uuid':
                prop(sb, pi, 'hidden', bstr(p.hidden, 'false'), 'boolean')
                break
            case 'colorPicker':
                break
            case 'repeat':
                prop(sb, pi, 'minOccurs', str(p.minOccurs) ?: str(c.minOccurs) ?: '0', 'int')
                prop(sb, pi, 'maxOccurs', str(p.maxOccurs) ?: str(c.maxOccurs) ?: '*', 'string')
                break
            case 'node-selector':
                prop(sb, pi, 'minSize', str(p.minSize) ?: str(c.minSize) ?: '0', 'int')
                prop(sb, pi, 'maxSize', str(p.maxSize) ?: str(c.maxSize), 'int')
                Map ds = datasourcesFor(f)[0]
                prop(sb, pi, 'itemManager', str(p.itemManager) ?: ds.id, 'datasource:item')
                if (!str(p.itemManager)) dsIds << ds.id
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
                prop(sb, pi, 'disableFlattening', bstr(p.disableFlattening, 'false'), 'boolean')
                prop(sb, pi, 'useSingleValueFilename', bstr(p.useSingleValueFilename), 'boolean')
                if (p.useMVS != null) prop(sb, pi, 'useMVS', bstr(p.useMVS), 'boolean')
                prop(sb, pi, 'contentTypes', ((List) (f.allowedTypes ?: [])).join(','), 'string')
                prop(sb, pi, 'tags', '', 'string')
                break
            default:
                prop(sb, pi, 'readonly', bstr(p.readonly), 'boolean')
        }
        sb.append(indent).append('\t</properties>\n')
        sb.append(indent).append('\t<constraints>\n')
        String ci = indent + '\t\t'
        if (control == 'node-selector') {
            constraint(sb, ci, 'allowDuplicates', bstr(c.allowDuplicates), 'boolean')
        } else if (control == 'checkbox-group') {
            if (str(c.minSize)) constraint(sb, ci, 'minSize', str(c.minSize), 'int')
        } else if (!(control in ['repeat', 'file-name', 'auto-filename', 'disabled', 'forcehttps', 'label', 'uuid', 'colorPicker'])) {
            constraint(sb, ci, 'required', bool(f.required) ? 'true' : '', 'boolean')
            if (control in ['input', 'internal-name', 'textarea', 'numeric-input', 'input-email', 'input-link', 'input-phone']) {
                constraint(sb, ci, 'pattern', str(c.pattern), 'string')
            }
        }
        sb.append(indent).append('\t</constraints>\n')
        if (control == 'repeat') {
            sb.append(indent).append('\t<fields>\n')
            ((List) (node.repeatChildren ?: [])).each { ch -> appendField(sb, ch, indent + '\t\t', dsIds) }
            sb.append(indent).append('\t</fields>\n')
        }
        sb.append(indent).append('</field>\n')
    }

    static Map systemField(String control, String id, String title, boolean required) {
        return [field: [id: id, label: title, description: '', help: '', primitive: 'string', control: control, defaultValue: '',
                        required: required, constraints: [:], properties: [:]],
                xmlId: id, path: [], fragments: [], repeatChildren: null]
    }

    /**
     * Generates the Studio 5 form-definition.xml for a type.
     * Returns [ok, xml, issues, datasources].
     */
    static Map generateFormDefinition(Map type, Map model) {
        Map flat = flattenType(type, model)
        List issues = []
        validateTypeDefinition(type).each { issues << issue('error', 'type-definition', it) }
        issues.addAll(flat.issues)
        boolean ok = !issues.any { it.level == 'error' }
        String typeId = str(type.id)
        String objectType = str(type.objectType) ?: (typeId.startsWith('/page/') ? 'page' : 'component')
        Set<String> dsIds = new LinkedHashSet<>()
        StringBuilder body = new StringBuilder()
        List sections = flat.sections
        boolean hasFileName = flat.fieldsByXmlId.keySet().any { it.endsWith('|file-name') }
        boolean hasInternal = flat.fieldsByXmlId.keySet().any { it.endsWith('|internal-name') }

        sections.eachWithIndex { s, idx ->
            body.append('\t\t<section>\n')
            body.append('\t\t\t<title>').append(esc(s.title)).append('</title>\n')
            body.append('\t\t\t<description>').append(esc(s.description)).append('</description>\n')
            body.append('\t\t\t<defaultOpen>').append((s.defaultOpen != null ? bool(s.defaultOpen) : idx == 0) ? 'true' : 'false').append('</defaultOpen>\n')
            body.append('\t\t\t<fields>\n')
            if (idx == 0) {
                if (!hasFileName) {
                    ContentModelEngine.appendField(body, ContentModelEngine.systemField('file-name', 'file-name', objectType == 'page' ? 'Page URL' : 'Component ID', false), '\t\t\t\t', dsIds)
                }
                if (!hasInternal) {
                    ContentModelEngine.appendField(body, ContentModelEngine.systemField('input', 'internal-name', 'Internal Name', true), '\t\t\t\t', dsIds)
                }
            }
            ((List) s.nodes).each { n -> ContentModelEngine.appendField(body, n, '\t\t\t\t', dsIds) }
            body.append('\t\t\t</fields>\n')
            body.append('\t\t</section>\n')
        }

        Map<String, Map> allDs = new LinkedHashMap<>()
        Closure collect
        collect = { List nodes ->
            nodes.each { n ->
                datasourcesFor(n.field).each { d -> allDs[d.id] = d }
                if (n.repeatChildren) {
                    collect(n.repeatChildren)
                }
            }
        }
        sections.each { collect(it.nodes) }

        // Datasources copied from the source form at import time: reproduce the original datasource ids and settings.
        if (type.sourceDatasources instanceof List) {
            Set<String> added = new LinkedHashSet<>(dsIds)
            Set<String> imported = new LinkedHashSet<>()
            ((List) type.sourceDatasources).each { d ->
                if (d instanceof Map && d.id) {
                    String rid = str(d.id)
                    allDs[rid] = [id: rid, type: str(d.type), title: str(d.title) ?: rid, iface: str(d.iface) ?: 'item',
                                  properties: ((List) (d['properties'] ?: [])).collect { pp -> [name: str(pp.name), value: pp.value == null ? '' : String.valueOf(pp.value), type: str(pp.type) ?: 'string'] }]
                    imported << rid
                }
            }
            // Fields later added to the imported type may still need their own datasources.
            imported.addAll(added)
            dsIds.clear()
            dsIds.addAll(imported)
        }

        StringBuilder sb = new StringBuilder()
        sb.append('<?xml version="1.0" encoding="UTF-8"?>\n')
        sb.append('<!-- Generated by Content Model Manager (org.rd.plugin.contentmodel). Do not edit by hand: edit the model and regenerate. -->\n')
        sb.append('<form>\n')
        sb.append('\t<title>').append(esc(str(type.label))).append('</title>\n')
        sb.append('\t<description>').append(esc(str(type.description))).append('</description>\n')
        sb.append('\t<objectType>').append(esc(objectType)).append('</objectType>\n')
        sb.append('\t<content-type>').append(esc(typeId)).append('</content-type>\n')
        String thumbnail = cleanThumbnail(type.imageThumbnail)
        if (thumbnail) sb.append('\t<imageThumbnail>').append(esc(thumbnail)).append('</imageThumbnail>\n')
        else sb.append('\t<imageThumbnail/>\n')
        sb.append('\t<quickCreate>').append(bool(type.quickCreate)).append('</quickCreate>\n')
        sb.append('\t<quickCreatePath>').append(esc(str(type.quickCreatePath))).append('</quickCreatePath>\n')
        sb.append('\t<properties>\n')
        prop(sb, '\t\t', 'display-template', str(type.displayTemplate), 'template')
        prop(sb, '\t\t', 'no-template-required', str(type.displayTemplate) ? '' : 'true', 'boolean')
        prop(sb, '\t\t', 'merge-strategy', str(type.mergeStrategy) ?: 'inherit-levels', 'string')
        sb.append('\t</properties>\n')
        sb.append('\t<sections>\n')
        sb.append(body)
        sb.append('\t</sections>\n')
        sb.append('\t<datasources>\n')
        dsIds.each { id ->
            Map d = allDs[id]
            if (!d) {
                return
            }
            sb.append('\t\t<datasource>\n')
            sb.append('\t\t\t<type>').append(esc(d.type)).append('</type>\n')
            sb.append('\t\t\t<id>').append(esc(d.id)).append('</id>\n')
            sb.append('\t\t\t<title>').append(esc(d.title)).append('</title>\n')
            sb.append('\t\t\t<interface>').append(esc(str(d.iface) ?: 'item')).append('</interface>\n')
            sb.append('\t\t\t<properties>\n')
            ((List) d['properties']).each { p -> prop(sb, '\t\t\t\t', p.name, p.value, p.type) }
            sb.append('\t\t\t</properties>\n')
            sb.append('\t\t</datasource>\n')
        }
        sb.append('\t</datasources>\n')
        sb.append('\t<previewable>').append(type.previewable == null ? true : bool(type.previewable)).append('</previewable>\n')
        sb.append('</form>\n')
        return [ok: ok, xml: sb.toString(), issues: issues, datasources: dsIds.collect { allDs[it] }.findAll { it }]
    }

    // ------------------------------------------------------------------------------------------------ graph

    /** Diagram graph: type nodes, fragment nodes, edges for references and fragment usage. */
    static Map graph(Map model) {
        List nodes = []
        List edges = []
        model.types.each { id, t ->
            Map flat = flattenType(t, model)
            nodes << [id: "type:${id}".toString(), kind: 'type', ref: id, label: str(t.label) ?: id, objectType: str(t.objectType),
                      fieldCount: flat.fieldsByXmlId.size(), hasErrors: flat.issues.any { it.level == 'error' }]
        }
        model.fragments.each { id, fr ->
            nodes << [id: "fragment:${id}".toString(), kind: 'fragment', ref: id, label: str(fr.label) ?: id, memberCount: ((List) fr.members).size()]
        }
        model.types.each { id, t ->
            referencedTypes(id, model).each { r ->
                if (model.types[r]) {
                    edges << [id: "ref:${id}->${r}".toString(), source: "type:${id}".toString(), target: "type:${r}".toString(), kind: 'reference']
                } else {
                    if (!nodes.any { it.id == "external:${r}".toString() }) {
                        nodes << [id: "external:${r}".toString(), kind: 'external', ref: r, label: r]
                    }
                    edges << [id: "ref:${id}->${r}".toString(), source: "type:${id}".toString(), target: "external:${r}".toString(), kind: 'reference']
                }
            }
            Set<String> used = new LinkedHashSet<>()
            Map flat = flattenType(t, model)
            Closure walk
            walk = { List ns -> ns.each { n -> ((List) (n.fragments ?: [])).each { used << it }; if (n.repeatChildren) walk(n.repeatChildren) } }
            flat.sections.each { walk(it.nodes) }
            used.each { fr ->
                if (model.fragments[fr]) {
                    edges << [id: "uses:${id}->${fr}".toString(), source: "type:${id}".toString(), target: "fragment:${fr}".toString(), kind: 'fragment']
                }
            }
        }
        model.fragments.each { id, fr ->
            ((List) fr.members).each { m ->
                if (str(m.kind) == 'fragment' && model.fragments[str(m.ref)]) {
                    edges << [id: "contains:${id}->${str(m.ref)}".toString(), source: "fragment:${id}".toString(), target: "fragment:${str(m.ref)}".toString(), kind: 'contains']
                }
            }
            model.fields.each { fid, f ->
                // repeat groups inside fragments are expanded above
            }
        }
        return [nodes: nodes, edges: edges.unique { it.id }]
    }

    // ------------------------------------------------------------------------------------------------ import & comparison

    static final List<String> SUFFIX_STRIP_ORDER = ['_html', '_dt', '_to', '_s', '_t', '_i', '_l', '_f', '_d', '_b', '_o']

    static String stripKnownSuffix(String rawId) {
        String id = str(rawId)
        if (!id || (id in UNSUFFIXED_IDS)) {
            return id
        }
        for (String s : SUFFIX_STRIP_ORDER) {
            if (id.length() > s.length() && id.endsWith(s)) {
                return id.substring(0, id.length() - s.length())
            }
        }
        return id
    }

    static String inferPrimitive(String rawId, String control, Map props) {
        String id = str(rawId)
        if (id.endsWith('_html')) return 'html'
        if (id.endsWith('_dt')) return 'date'
        if (id.endsWith('_to')) return 'time'
        if (id.endsWith('_t')) return 'text'
        if (id.endsWith('_i')) return 'int'
        if (id.endsWith('_l')) return 'long'
        if (id.endsWith('_f')) return 'float'
        if (id.endsWith('_d')) return 'double'
        if (id.endsWith('_b')) return 'boolean'
        if (id.endsWith('_o')) return 'object'
        if (id.endsWith('_s')) return 'string'
        switch (control) {
            case 'rte': return 'html'
            case 'textarea': return 'text'
            case 'numeric-input': return 'int'
            case 'checkbox':
            case 'disabled':
            case 'forcehttps': return 'boolean'
            case 'date-time':
            case 'expired-date': return 'date'
            case 'time': return 'time'
            case 'repeat':
            case 'node-selector':
            case 'checkbox-group': return 'object'
            case 'page-nav-order': return 'float'
            case 'input': return bool(props?.tokenize) ? 'text' : 'string'
            default: return 'string'
        }
    }

    static Map parseFormDefinition(String xml, String typeIdOverride = null) {
        def root = parse(xml)
        String contentType = typeIdOverride ?: txt(kids(root, 'content-type'))
        String title = txt(kids(root, 'title')) ?: contentType
        String description = txt(kids(root, 'description'))
        String objectType = txt(kids(root, 'objectType')) ?: (contentType.startsWith('/component/') ? 'component' : 'page')
        boolean previewable = txt(kids(root, 'previewable')) != 'false'
        boolean quickCreate = txt(kids(root, 'quickCreate')) == 'true'
        String quickCreatePath = txt(kids(root, 'quickCreatePath'))
        String displayTemplate = ''
        String mergeStrategy = 'inherit-levels'

        kids(kids(root, 'properties')[0], 'property').each { pEl ->
            String n = txt(kids(pEl, 'name'))
            String v = txt(kids(pEl, 'value'))
            if (n == 'display-template') displayTemplate = v
            if (n == 'merge-strategy' && v) mergeStrategy = v
        }

        Map<String, Map> dsById = new LinkedHashMap<>()
        List sourceDatasources = []
        kids(kids(root, 'datasources')[0], 'datasource').each { dEl ->
            String did = txt(kids(dEl, 'id'))
            String dtype = txt(kids(dEl, 'type'))
            Map dprops = new LinkedHashMap()
            kids(kids(dEl, 'properties')[0], 'property').each { dp ->
                dprops[txt(kids(dp, 'name'))] = txt(kids(dp, 'value'))
            }
            if (did) dsById[did] = [id: did, type: dtype, properties: dprops]
            if (did) {
                List plist = []
                kids(kids(dEl, 'properties')[0], 'property').each { dp ->
                    plist << [name: txt(kids(dp, 'name')), value: txt(kids(dp, 'value')), type: txt(kids(dp, 'type')) ?: 'string']
                }
                sourceDatasources << [id: did, type: dtype, title: txt(kids(dEl, 'title')) ?: did, iface: txt(kids(dEl, 'interface')) ?: 'item', properties: plist]
            }
        }

        Map<String, Map> fields = new LinkedHashMap<>()
        List sections = []
        Set<String> reservedIds = new LinkedHashSet<>()
        Closure reserve
        reserve = { List fs ->
            fs.each { fEl ->
                reservedIds << stripKnownSuffix(txt(kids(fEl, 'id'))).toLowerCase()
                reserve(kids(kids(fEl, 'fields'), 'field') as List)
            }
        }
        kids(kids(root, 'sections'), 'section').each { sEl -> reserve(kids(kids(sEl, 'fields'), 'field') as List) }

        Closure parseFieldEl
        parseFieldEl = { def fEl ->
            String control = txt(kids(fEl, 'type')) ?: 'input'
            String rawId = txt(kids(fEl, 'id'))
            if (!rawId) return null
            String plainId = stripKnownSuffix(rawId)
            String fTitle = txt(kids(fEl, 'title')) ?: plainId
            String fDesc = txt(kids(fEl, 'description'))
            String fHelp = txt(kids(fEl, 'help'))
            String fDef = txt(kids(fEl, 'defaultValue'))

            Map props = new LinkedHashMap()
            kids(kids(fEl, 'properties')[0], 'property').each { pEl ->
                String pn = txt(kids(pEl, 'name'))
                String pv = txt(kids(pEl, 'value'))
                String pt = txt(kids(pEl, 'type'))
                if (!pn) return
                if (pt == 'boolean') {
                    props[pn] = (pv == 'true')
                } else if (pt == 'int' && pv.matches('-?[0-9]+')) {
                    props[pn] = Integer.parseInt(pv)
                } else {
                    props[pn] = pv
                }
            }

            Map cons = new LinkedHashMap()
            boolean req = false
            kids(kids(fEl, 'constraints')[0], 'constraint').each { cEl ->
                String cn = txt(kids(cEl, 'name'))
                String cv = txt(kids(cEl, 'value'))
                String ct = txt(kids(cEl, 'type'))
                if (!cn) return
                if (cn == 'required') {
                    req = (cv == 'true')
                } else if (ct == 'boolean') {
                    cons[cn] = (cv == 'true')
                } else if (ct == 'int' && cv.matches('-?[0-9]+')) {
                    cons[cn] = Integer.parseInt(cv)
                } else {
                    cons[cn] = cv
                }
            }

            String primitive = inferPrimitive(rawId, control, props)
            List<String> allowedTypes = []
            String itemMode = 'shared'
            String repoPath = ''
            List options = []
            List members = []

            if (control == 'node-selector') {
                String ctStr = str(props.contentTypes)
                if (ctStr) {
                    allowedTypes.addAll(ctStr.split(',').collect { it.trim() }.findAll { it })
                }
                String imStr = str(props.itemManager)
                imStr.split(',').collect { it.trim() }.findAll { it }.each { dsId ->
                    Map ds = dsById[dsId]
                    if (ds) {
                        if (str(ds.type).contains('embedded')) itemMode = 'embedded'
                        String dsCt = str(ds['properties']?.contentType) ?: str(ds['properties']?.contentTypes)
                        if (dsCt) {
                            dsCt.split(',').collect { it.trim() }.findAll { it && !(it in allowedTypes) }.each { allowedTypes << it }
                        }
                        if (!repoPath && str(ds['properties']?.repoPath)) repoPath = str(ds['properties']?.repoPath)
                    }
                }
                props.remove('contentTypes')
                props.remove('tags')
            }

            if (control in ['dropdown', 'checkbox-group']) {
                String dsId = str(props.datasource)
                Map ds = dsById[dsId]
                if (ds && str(ds['properties']?.options)) {
                    try {
                        def parsed = JSON.readValue(str(ds['properties'].options), List.class)
                        if (parsed instanceof List) {
                            parsed.each { o ->
                                if (o instanceof Map) options << [key: str(o.key), value: str(o.value)]
                            }
                        }
                    } catch (Exception ignored) { }
                }
            }

            if (control == 'repeat') {
                kids(kids(fEl, 'fields')[0], 'field').each { chEl ->
                    def ch = parseFieldEl(chEl)
                    if (ch) {
                        members << [kind: 'field', ref: ch.id]
                    }
                }
            }

            Map fieldDef = [
                id          : plainId,
                originalId  : rawId,
                label       : fTitle,
                description : fDesc,
                help        : fHelp,
                primitive   : primitive,
                control     : control,
                defaultValue: fDef,
                required    : req,
                properties  : props,
                constraints : cons,
                allowedTypes: allowedTypes,
                itemMode    : itemMode,
                repoPath    : repoPath,
                options     : options,
                members     : members
            ]
            List<Map> sameBase = fields.values().findAll { Map existing ->
                stripKnownSuffix(str(existing.originalId)).equalsIgnoreCase(plainId) && str(existing.originalId) != ''
            } as List<Map>
            Map duplicate = fields.values().find { Map existing ->
                str(existing.originalId) == rawId && str(existing.primitive) == primitive
            } as Map
            if (duplicate != null) {
                fieldDef.id = duplicate.id
                return fieldDef
            }
            // Case-only spellings of the same full field remain one field, as before.
            Map caseVariant = sameBase.find { Map existing ->
                str(existing.originalId).equalsIgnoreCase(rawId) && str(existing.primitive) == primitive
            }
            if (caseVariant != null) {
                fieldDef.id = caseVariant.id
                return fieldDef
            }
            boolean taken = fields.keySet().any { String.valueOf(it).equalsIgnoreCase(plainId) }
            if (sameBase || taken) {
                String suffix
                switch (control) {
                    case 'repeat': suffix = 'List'; break
                    case 'rte': suffix = 'Html'; break
                    case 'node-selector': suffix = 'Items'; break
                    default: suffix = primitive ? (primitive.substring(0, 1).toUpperCase() + primitive.substring(1)) : 'Value'
                }
                String candidate = plainId + suffix
                int n = 2
                while (reservedIds.contains(candidate.toLowerCase()) || fields.keySet().any { String.valueOf(it).equalsIgnoreCase(candidate) }) {
                    candidate = plainId + suffix + n
                    n++
                }
                fieldDef.id = candidate
                fieldDef.distinctVariant = true
            }
            fields[str(fieldDef.id)] = fieldDef
            return fieldDef
        }

        kids(kids(root, 'sections')[0], 'section').each { sEl ->
            String sTitle = txt(kids(sEl, 'title')) ?: 'Section'
            String sDesc = txt(kids(sEl, 'description'))
            List sMembers = []
            kids(kids(sEl, 'fields')[0], 'field').each { fEl ->
                Map fd = parseFieldEl(fEl)
                if (fd) sMembers << [kind: 'field', ref: fd.id]
            }
            sections << [title: sTitle, description: sDesc, members: sMembers]
        }

        Map typeDef = [
            id             : contentType,
            label          : title,
            description    : description,
            objectType     : objectType,
            previewable    : previewable,
            displayTemplate: displayTemplate,
            quickCreate    : quickCreate,
            quickCreatePath: quickCreatePath,
            mergeStrategy  : mergeStrategy,
            sections       : sections
        ]
        typeDef.sourceDatasources = sourceDatasources
        typeDef.imageThumbnail = cleanThumbnail(txt(kids(root, 'imageThumbnail')))
        return [type: typeDef, fields: fields, datasources: sourceDatasources]
    }

    static boolean isControlCompatible(String control, String primitive, String fieldId = '') {
        if (!control) return false
        if (fieldId == 'file-name' && (control in ['file-name', 'auto-filename'])) return true
        Map p = PRIMITIVES[str(primitive)]
        if (!p) return false
        return (control in (List) p.controls)
    }

    private static Integer parsePosInt(Object v) {
        if (v == null) return null
        String s = String.valueOf(v).trim()
        if (s.matches('[0-9]+')) {
            try { return Integer.parseInt(s) } catch (Exception ignored) { return null }
        }
        return null
    }

    static Map mergeLengthProperties(Map baseProps, Map incomingProps) {
        Map out = new LinkedHashMap(baseProps instanceof Map ? baseProps : [:])
        ['maxlength', 'size'].each { String k ->
            Integer a = parsePosInt(out[k])
            Integer b = parsePosInt(incomingProps instanceof Map ? incomingProps[k] : null)
            if (a != null && b != null) {
                out[k] = Math.max(a, b)
            } else if (b != null) {
                out[k] = b
            }
        }
        return out
    }

    private static String normVal(Object v) {
        if (v == null) return ''
        String s = String.valueOf(v).trim()
        if (s == 'false') return ''
        return s
    }

    private static Map normMap(Map m) {
        Map out = new TreeMap()
        if (m instanceof Map) {
            m.each { k, v ->
                String ks = str(k)
                if (ks in ['supportedChannels', 'tags', 'contentTypes', 'size', 'maxlength']) return
                String nv = normVal(v)
                if (nv) out[ks] = nv
            }
        }
        return out
    }

    /**
     * Compares an existing/reference field against a proposed imported field.
     * - Differences in size and maxlength are NOT conflicts (merge to largest value).
     * - Differences ONLY in control are NOT conflicts when the control is compatible with the field's primitive
     *   (handled via a per-type control override on the member reference).
     */
    static Map compareFields(Map existing, Map proposed) {
        List diffs = []
        boolean controlDiffers = (str(existing.control) != str(proposed.control))
        boolean primitiveMatches = (str(existing.primitive) == str(proposed.primitive))
        boolean compatibleCtrl = controlDiffers && primitiveMatches && isControlCompatible(str(proposed.control), str(existing.primitive), str(existing.id))

        if (controlDiffers && !compatibleCtrl) {
            diffs << [attr: 'control', existing: str(existing.control), proposed: str(proposed.control)]
        }
        if (!primitiveMatches) {
            diffs << [attr: 'primitive', existing: str(existing.primitive), proposed: str(proposed.primitive)]
        }
        if (bool(existing.required) != bool(proposed.required)) {
            diffs << [attr: 'required', existing: String.valueOf(bool(existing.required)), proposed: String.valueOf(bool(proposed.required))]
        }
        Map ep = normMap((Map) existing['properties'])
        Map pp = normMap((Map) proposed['properties'])
        (ep.keySet() + pp.keySet()).sort().each { k ->
            if (ep[k] != pp[k]) {
                diffs << [attr: 'property.' + k, existing: ep[k] ?: '(default)', proposed: pp[k] ?: '(default)']
            }
        }
        Map ec = normMap((Map) existing.constraints)
        Map pc = normMap((Map) proposed.constraints)
        (ec.keySet() + pc.keySet()).sort().each { k ->
            if (ec[k] != pc[k]) {
                diffs << [attr: 'constraint.' + k, existing: ec[k] ?: '(none)', proposed: pc[k] ?: '(none)']
            }
        }
        List ea = ((List) (existing.allowedTypes ?: [])).collect { str(it) }.sort()
        List pa = ((List) (proposed.allowedTypes ?: [])).collect { str(it) }.sort()
        if (ea != pa) {
            diffs << [attr: 'allowedTypes', existing: ea.join(', '), proposed: pa.join(', ')]
        }
        List em = ((List) (existing.members ?: [])).collect { str(it.kind) + ':' + str(it.ref) }
        List pm = ((List) (proposed.members ?: [])).collect { str(it.kind) + ':' + str(it.ref) }
        if (em != pm) {
            diffs << [attr: 'members', existing: em.join(', '), proposed: pm.join(', ')]
        }

        List limitChanges = []
        Map mergedProps = mergeLengthProperties((Map) existing['properties'], (Map) proposed['properties'])
        if (diffs.isEmpty()) {
            ['maxlength', 'size'].each { String k ->
                Integer oldVal = parsePosInt(((Map) existing['properties'])?.get(k))
                Integer newVal = parsePosInt(mergedProps[k])
                if (newVal != null && (oldVal == null || newVal > oldVal)) {
                    limitChanges << [attr: k, from: oldVal != null ? String.valueOf(oldVal) : '(default)', to: String.valueOf(newVal)]
                }
            }
        }

        return [
            equivalent        : diffs.isEmpty(),
            diffs             : diffs,
            controlOverride   : (diffs.isEmpty() && compatibleCtrl) ? str(proposed.control) : null,
            mergedProperties  : mergedProps,
            raisedFromExisting: !limitChanges.isEmpty(),
            limitChanges      : limitChanges
        ]
    }
}
