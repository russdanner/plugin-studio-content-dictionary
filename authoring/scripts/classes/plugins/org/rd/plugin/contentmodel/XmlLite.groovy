package plugins.org.rd.plugin.contentmodel

import groovy.transform.CompileStatic
import javax.xml.parsers.DocumentBuilderFactory
import org.w3c.dom.Node

/**
 * Parses XML into plain nested maps so callers do not walk the DOM through the script sandbox.
 * Node shape: [name: String, text: String, children: List]
 */
@CompileStatic
class XmlLite {
    static def parse(String xml) {
        def factory = DocumentBuilderFactory.newInstance()
        factory.setNamespaceAware(false)
        factory.setFeature('http://apache.org/xml/features/disallow-doctype-decl', true)
        def builder = factory.newDocumentBuilder()
        def doc = builder.parse(new ByteArrayInputStream(xml.getBytes('UTF-8')))
        def root = doc.getDocumentElement()
        return toMap(root as Node)
    }

    static def toMap(Node el) {
        def kids = []
        StringBuilder text = new StringBuilder()
        def c = el.getFirstChild()
        while (c != null) {
            short t = c.getNodeType()
            if (t == Node.ELEMENT_NODE) {
                kids << toMap(c as Node)
            } else if (t == Node.TEXT_NODE || t == Node.CDATA_SECTION_NODE) {
                text.append(c.getNodeValue())
            }
            c = c.getNextSibling()
        }
        return [name: el.getNodeName(), text: text.toString(), children: kids]
    }

    static def kids(Map node, String name) {
        def out = []
        if (node == null) return out
        def children = node.children
        if (!(children instanceof List)) return out
        for (Object ch : (List) children) {
            def m = ch as Map
            if (name == (m.name as String)) out << m
        }
        return out
    }

    static String txt(Object node) {
        if (node == null) return ''
        if (node instanceof List) {
            def l = (List) node
            if (l.isEmpty()) return ''
            node = l.get(0)
        }
        if (node instanceof Map) {
            def t = ((Map) node).text
            return t == null ? '' : t.toString()
        }
        return ''
    }
}
