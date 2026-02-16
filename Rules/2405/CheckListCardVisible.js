export default function WOHasChecklist(context) {

    let wo = context.binding.OrderId;

    if (!wo) {
        return false;
    }

    let qry = "$filter=OrderId eq '" + wo + "'";

    return context.count(
        '/SAPAssetManager/Services/AssetManager.service',
        'EAMChecklistLinks',
        qry
    ).then(function (count) {
        if (count > 0)
            return true;
        else
            return false;
    });
}
