import plugins.org.rd.plugin.contentmodel.ContentModelEngine as E
import groovy.xml.XmlSlurper

int failures = 0
def check = { String name, boolean ok, def detail = '' ->
    println((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  -> ' + detail))
    if (!ok) failures++
}

Map model = [fields: [:], fragments: [:], types: [:]]
def F = { Map f -> f.members = f.members ?: []; f.constraints = f.constraints ?: [:]; f['properties'] = f['properties'] ?: [:]; f.allowedTypes = f.allowedTypes ?: []; f.options = f.options ?: []; model.fields[f.id] = f; f }

F([id: 'title', label: 'Title', primitive: 'text', control: 'input', required: true, constraints: [maxLength: 100]])
F([id: 'author', label: 'Author', primitive: 'string', control: 'input'])
F([id: 'body', label: 'Body', primitive: 'html', control: 'rte'])
F([id: 'summary', label: 'Summary', primitive: 'text', control: 'textarea'])
F([id: 'featured', label: 'Featured', primitive: 'boolean', control: 'checkbox', defaultValue: 'false'])
F([id: 'publishDate', label: 'Publish Date', primitive: 'date', control: 'date-time'])
F([id: 'rating', label: 'Rating', primitive: 'int', control: 'numeric-input', constraints: [min: 0, max: 5]])
F([id: 'price', label: 'Price', primitive: 'double', control: 'numeric-input'])
F([id: 'views', label: 'Views', primitive: 'long', control: 'numeric-input'])
F([id: 'weight', label: 'Weight', primitive: 'float', control: 'numeric-input'])
F([id: 'image', label: 'Image', primitive: 'string', control: 'image-picker'])
F([id: 'metaTitle', label: 'Meta Title', primitive: 'string', control: 'input'])
F([id: 'metaDescription', label: 'Meta Description', primitive: 'text', control: 'textarea'])
F([id: 'header', label: 'Header', primitive: 'object', control: 'node-selector', allowedTypes: ['/component/header'], itemMode: 'shared', repoPath: '/site/components/headers'])
F([id: 'sections', label: 'Sections', primitive: 'object', control: 'repeat', members: [[kind: 'fragment', ref: 'seo'], [kind: 'field', ref: 'body']]])
F([id: 'related', label: 'Related Articles', primitive: 'object', control: 'node-selector', allowedTypes: ['/page/article'], itemMode: 'shared'])
F([id: 'widgets', label: 'Widgets', primitive: 'object', control: 'node-selector', allowedTypes: ['/component/widget'], itemMode: 'embedded'])
F([id: 'caption', label: 'Caption', primitive: 'string', control: 'input'])

model.fragments['seo'] = [id: 'seo', label: 'SEO', members: [[kind: 'field', ref: 'metaTitle'], [kind: 'field', ref: 'metaDescription']]]
model.fragments['seoPlus'] = [id: 'seoPlus', label: 'SEO Plus', members: [[kind: 'fragment', ref: 'seo'], [kind: 'field', ref: 'image']]]
model.fragments['meta'] = [id: 'meta', label: 'Meta', members: [[kind: 'field', ref: 'author'], [kind: 'field', ref: 'publishDate'], [kind: 'field', ref: 'featured']]]

model.types['/component/header'] = [id: '/component/header', label: 'Header', objectType: 'component', sections: [[title: 'Header', members: [[kind: 'field', ref: 'title']]]]]
model.types['/component/widget'] = [id: '/component/widget', label: 'Widget', objectType: 'component', sections: [[title: 'Widget', members: [[kind: 'field', ref: 'caption'], [kind: 'field', ref: 'body']]]]]
model.types['/page/article'] = [id: '/page/article', label: 'Article', objectType: 'page', description: 'An article', previewable: true,
    sections: [
        [title: 'Page Properties', members: [[kind: 'field', ref: 'title'], [kind: 'field', ref: 'header'], [kind: 'fragment', ref: 'meta']]],
        [title: 'Content', members: [[kind: 'field', ref: 'summary'], [kind: 'field', ref: 'sections'], [kind: 'field', ref: 'related'], [kind: 'field', ref: 'widgets'], [kind: 'fragment', ref: 'seoPlus'], [kind: 'field', ref: 'rating']]]
    ]]

// suffixes
check('suffix text input', E.xmlId(model.fields.title) == 'title_t', E.xmlId(model.fields.title))
check('suffix html', E.xmlId(model.fields.body) == 'body_html')
check('suffix object repeat', E.xmlId(model.fields.sections) == 'sections_o')
check('suffix double', E.xmlId(model.fields.price) == 'price_d')

// round trip XML
def fx = E.fieldToXml(model.fields.sections + [version: 3])
def fb = E.fieldFromXml(fx)
check('field xml round trip', fb.id == 'sections' && fb.members.size() == 2 && fb.members[0].kind == 'fragment' && fb.version == 3, fb)
def tx = E.typeToXml(model.types['/page/article'] + [version: 2])
def tb = E.typeFromXml(tx)
check('type xml round trip', tb.id == '/page/article' && tb.sections.size() == 2 && tb.sections[1].members.size() == 6, tb)
def frx = E.fragmentToXml(model.fragments.seoPlus)
check('fragment xml round trip', E.fragmentFromXml(frx).members[0].ref == 'seo')

// flatten nested fragments in order
def flat = E.flattenType(model.types['/page/article'], model)
def content = flat.sections[1].nodes.collect { it.xmlId }
check('flatten keeps order and expands nested fragments', content == ['summary_t', 'sections_o', 'related_o', 'widgets_o', 'metaTitle_s', 'metaDescription_t', 'image_s', 'rating_i'], content)
def repeatKids = flat.sections[1].nodes[1].repeatChildren.collect { it.xmlId }
check('repeat children expand fragments', repeatKids == ['metaTitle_s', 'metaDescription_t', 'body_html'], repeatKids)
check('valid model has no errors', !flat.issues.any { it.level == 'error' }, flat.issues)

// duplicate through two fragments
Map dup = [fields: model.fields, fragments: model.fragments + [dupFrag: [id: 'dupFrag', label: 'Dup', members: [[kind: 'field', ref: 'metaTitle']]]], types: [:]]
dup.types['/page/dup'] = [id: '/page/dup', label: 'Dup', objectType: 'page', sections: [[title: 'A', members: [[kind: 'fragment', ref: 'seo'], [kind: 'fragment', ref: 'dupFrag']]]]]
def dflat = E.flattenType(dup.types['/page/dup'], dup)
def di = dflat.issues.find { it.code == 'duplicate-field' }
check('duplicate field via two fragments is an error showing both paths', di && di.paths.size() == 2 && di.message.contains('fragment seo') && di.message.contains('fragment dupFrag'), dflat.issues)

// cycle
Map cyc = [fields: model.fields, fragments: [a: [id: 'a', label: 'A', members: [[kind: 'fragment', ref: 'b']]], b: [id: 'b', label: 'B', members: [[kind: 'fragment', ref: 'c']]], c: [id: 'c', label: 'C', members: [[kind: 'fragment', ref: 'a']]]], types: [:]]
def cycRes = E.expandMembers([[kind: 'fragment', ref: 'a']], cyc, [], [], [])
def ci = cycRes.issues.find { it.code == 'fragment-cycle' }
check('fragment cycle detected with chain', ci && ci.chain == ['a', 'b', 'c', 'a'], cycRes.issues)

// where used through nesting
def wu = E.whereUsed('field', 'metaTitle', model)
check('where-used follows nested fragments and repeats', wu.types.contains('/page/article') && wu.fragments.containsAll(['seo', 'seoPlus']) && wu.repeats.contains('sections'), wu)

// closure
def cl = E.dependencyClosure(['/page/article'], model)
check('closure includes referenced types', cl.types.containsAll(['/page/article', '/component/header', '/component/widget']), cl)
check('closure lists fragments', cl.fragments.containsAll(['seo', 'seoPlus', 'meta']), cl.fragments)
check('closure lists datasources', cl.datasources*.id.containsAll(['header-shared', 'related-shared', 'widgets-embedded', 'cm-upload-images']), cl.datasources*.id)

// generation
def gen = E.generateFormDefinition(model.types['/page/article'], model)
check('generation ok', gen.ok, gen.issues)
def form = new XmlSlurper(false, false).parseText(gen.xml)
check('generated root is form', form.name() == 'form')
check('generated content-type', form.'content-type'.text() == '/page/article')
def ids = form.sections.section.fields.field.collect { it.id.text() }
check('system fields added first', ids[0] == 'file-name' && ids[1] == 'internal-name', ids)
def widgetDs = form.datasources.datasource.find { it.id.text() == 'widgets-embedded' }
check('embedded node selector uses embedded-content', widgetDs && widgetDs.type.text() == 'embedded-content', form.datasources.datasource.collect { it.id.text() + ':' + it.type.text() })
def rep = form.sections.section.fields.field.find { it.id.text() == 'sections_o' }
check('repeat has nested fields', rep.fields.field.collect { it.id.text() } == ['metaTitle_s', 'metaDescription_t', 'body_html'], rep.fields.field.collect { it.id.text() })

def outDir = args.length > 0 ? args[0] : '/tmp/cm-out'
new File(outDir).mkdirs()
new File(outDir, 'generated-page-article-form-definition.xml').text = gen.xml
new File(outDir, 'sample-field-sections.xml').text = fx
new File(outDir, 'sample-type-article.xml').text = tx
new File(outDir, 'sample-fragment-seoPlus.xml').text = frx

// compare structure with real Studio 5 form definitions
if (args.length > 1) {
    def sites = new File(args[1])
    def real = []
    sites.eachDir { site ->
        def ct = new File(site, 'sandbox/config/studio/content-types')
        if (ct.exists()) ct.eachFileRecurse { if (it.name == 'form-definition.xml') real << it }
    }
    Set realTop = new TreeSet(), realFieldKids = new TreeSet(), realControls = new TreeSet(), realDs = new TreeSet()
    real.each { f ->
        try {
            def r = new XmlSlurper(false, false).parse(f)
            r.children().each { realTop << it.name() }
            r.depthFirst().findAll { it.name() == 'field' }.each { fl -> fl.children().each { realFieldKids << it.name() }; realControls << fl.type.text() }
            r.depthFirst().findAll { it.name() == 'datasource' }.each { d -> realDs << d.type.text() }
        } catch (e) { }
    }
    Set genTop = new TreeSet(), genFieldKids = new TreeSet(), genControls = new TreeSet(), genDs = new TreeSet()
    form.children().each { genTop << it.name() }
    form.depthFirst().findAll { it.name() == 'field' }.each { fl -> fl.children().each { genFieldKids << it.name() }; genControls << fl.type.text() }
    form.depthFirst().findAll { it.name() == 'datasource' }.each { d -> genDs << d.type.text() }
    println "real form definitions scanned: ${real.size()}"
    println "top-level elements  real: ${realTop}"
    println "top-level elements  gen : ${genTop}"
    println "generated top-level not seen in real: ${genTop - realTop}"
    println "real top-level not in generated: ${realTop - genTop}"
    println "field children real: ${realFieldKids}"
    println "field children gen : ${genFieldKids}"
    println "generated field children not seen in real: ${genFieldKids - realFieldKids}"
    println "generated controls not seen in real: ${genControls - realControls}"
    println "generated datasources not seen in real: ${genDs - realDs} (embedded-content is a Studio 5 descriptor: studio-ui descriptors/dataSources/embeddedContent.ts)"
    check('generated top-level elements are a subset of real ones', (genTop - realTop).isEmpty())
    check('generated field children are a subset of real ones', (genFieldKids - realFieldKids).isEmpty())
}
println failures == 0 ? 'ALL PASSED' : "${failures} FAILED"
System.exit(failures == 0 ? 0 : 1)
