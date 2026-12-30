/*
 * GET /studio/api/2/plugin/{siteId}/script/plugins/org/rd/plugin/contentmodel/content-model
 *   action=list                                   the whole model, validation, generation state and diagram graph
 *   action=primitives                             primitives, suffixes, OpenSearch types and allowed controls
 *   action=where-used kind=field|fragment|type id  where the item is used, including affected target projects
 *   action=validate                               validation of the stored model
 *   action=generate type=/page/x                  preview of the generated form-definition.xml (nothing written)
 *   action=sites                                  other projects the user belongs to
 *   action=closure types=/page/a,/page/b          dependency closure
 *   action=distributions                          distribution records with drift and out-of-date checks
 *   action=graph                                  diagram nodes and edges
 */

import plugins.org.rd.plugin.contentmodel.ContentModelEngine
import plugins.org.rd.plugin.contentmodel.ContentModelSupport

def result
try {
    def site = siteId
    boolean edit = ContentModelSupport.canEdit(applicationContext, site)
    result = ContentModelSupport.checkAccess(applicationContext, site, false)
    if (result == null) {
        switch (params.action ?: 'list') {
            case 'list':
                result = ContentModelSupport.list(applicationContext, site, edit)
                break
            case 'primitives':
                result = [success: true, primitives: ContentModelEngine.primitiveCatalog()]
                break
            case 'where-used':
                result = ContentModelSupport.whereUsed(applicationContext, site, params.kind ?: 'field', params.id)
                break
            case 'validate':
                result = ContentModelSupport.validate(applicationContext, site, [:])
                break
            case 'generate':
                result = ContentModelSupport.generate(applicationContext, site, [types: params.type ? [params.type] : null, preview: true])
                break
            case 'sites':
                result = ContentModelSupport.sites(applicationContext, site)
                break
            case 'closure':
                def model = ContentModelSupport.loadModel(applicationContext, site)
                result = [success: true, closure: ContentModelEngine.dependencyClosure(ContentModelSupport.stringList(params.types), model)]
                break
            case 'distributions':
                result = ContentModelSupport.distributions(applicationContext, site)
                break
            case 'source-sites':
                result = ContentModelSupport.sourceSites(applicationContext, site)
                break
            case 'source-types':
                result = ContentModelSupport.sourceTypes(applicationContext, site, params.sourceSite)
                break
            case 'publish-status':
                result = ContentModelSupport.publishStatus(applicationContext, site)
                break
            case 'field-usage':
                result = ContentModelSupport.fieldUsage(applicationContext, site)
                break
            case 'field-projects':
                result = ContentModelSupport.fieldProjects(applicationContext, site)
                break
            case 'graph':
                result = [success: true, graph: ContentModelEngine.graph(ContentModelSupport.loadModel(applicationContext, site))]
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
