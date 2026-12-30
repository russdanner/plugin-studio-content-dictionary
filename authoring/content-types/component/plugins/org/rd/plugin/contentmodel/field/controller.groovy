/*
 * Content lifecycle hook for /component/plugins/org/rd/plugin/contentmodel/field.
 * Regenerates managed content types using this field whenever it is saved (including from Studio's sidebar).
 */
import plugins.org.rd.plugin.contentmodel.ContentModelSupport

if (contentLifecycleOperation in ['UPDATE', 'NEW']) {
    ContentModelSupport.onFieldLifecycleSave(applicationContext, site, path)
}
