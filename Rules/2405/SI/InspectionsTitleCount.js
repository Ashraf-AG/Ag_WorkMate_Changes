/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
// import CardTitles from "./CardTitles";
// export default function InspectionsTitleCount(clientAPI) {
//     return CardTitles(clientAPI, "OVP_INSPCOUNT");
// }


// export default function InspectionsTitleCount(context) {

//     return context.count(
//         '/SAPAssetManager/Services/AssetManager.service',
//         'EAMChecklistLinks',
//         ''
//     ).then(function (count) {
//         return count;
//     });
// }


export default async function InspectionsTitleCount(context) {

    const results = await context.read(
        '/SAPAssetManager/Services/AssetManager.service',
        'EAMChecklistLinks',
        [],
        '$select=OrderId'
    );

    if (!results || results.length === 0) {
        return 0;
    }

    const uniqueOrders = new Set();

    results.forEach(item => {
        if (item.OrderId) {
            uniqueOrders.add(item.OrderId);
        }
    });

    return uniqueOrders.size;
}

