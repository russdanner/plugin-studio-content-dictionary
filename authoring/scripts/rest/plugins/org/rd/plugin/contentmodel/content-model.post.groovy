/*
 * POST /studio/api/2/plugin/{siteId}/script/plugins/org/rd/plugin/contentmodel/content-model
 * JSON body:
 *   {action: 'save', kind: 'field'|'fragment'|'type', item: {...}, confirm: false|true}
 *        confirm=false returns the where-used impact and any new validation errors without saving.
 *        confirm=true saves the item and regenerates every affected form definition in this project.
 *   {action: 'validate', kind?, item?}             validate the stored model, optionally with one item replaced
 *   {action: 'generate', types?: [...]}            regenerate form definitions in this project
 *   {action: 'delete', kind, id}                   delete a model item in this project only (refused while used)
 *   {action: 'plan', types: [...], targets: [...]} dependency closure, drift flags and diffs; nothing written
 *   {action: 'publish', types: [...], targets: [...], overwrite?: ['target|path']}
 *        writes the closure into the target sandboxes and records the distribution. Never deletes.
 */

import plugins.org.rd.plugin.contentmodel.ContentModelSupport

def result
try {
    def site = siteId
    Map body = ContentModelSupport.readBody(request)
    String action = (body.action ?: '') as String
    boolean edit = action in ['save', 'generate', 'delete', 'publish', 'import-apply', 'regenerate-field']
    result = ContentModelSupport.checkAccess(applicationContext, site, edit)
    if (result == null) {
        switch (action) {
            case 'save':
                result = ContentModelSupport.save(applicationContext, site, body)
                break
            case 'validate':
                result = ContentModelSupport.validate(applicationContext, site, body)
                break
            case 'generate':
                result = ContentModelSupport.generate(applicationContext, site, body)
                break
            case 'delete':
                result = ContentModelSupport.deleteModelItem(applicationContext, site, body)
                break
            case 'plan':
                result = ContentModelSupport.plan(applicationContext, site, ContentModelSupport.stringList(body.types), ContentModelSupport.stringList(body.targets))
                break
            case 'import-plan':
                result = ContentModelSupport.importPlan(applicationContext, site, String.valueOf(body.sourceSite ?: ''), ContentModelSupport.stringList(body.typeIds))
                break
            case 'import-apply':
                result = ContentModelSupport.importApply(applicationContext, site, body)
                break
            case 'publish':
                result = ContentModelSupport.publish(applicationContext, site, body)
                break
            case 'regenerate-field':
                result = ContentModelSupport.regenerateForField(applicationContext, site, ContentModelEngine.str(body.fieldId), ContentModelEngine.str(body.path))
                break
            default:
                result = ContentModelSupport.failure(400, 'Unknown action')
        }
    }
} catch (IllegalArgumentException e) {
    result = ContentModelSupport.failure(400, e.message)
} catch (Throwable t) {
    result = ContentModelSupport.unexpected(t)
}
if (result.httpStatus) {
    response.status = result.remove('httpStatus') as int
}
return result
