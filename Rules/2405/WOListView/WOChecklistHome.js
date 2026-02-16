/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */

import ValidationLibrary from '../../../../SAPAssetManager/Rules/Common/Library/ValidationLibrary';
import PersonaLibrary from '../../../../SAPAssetManager/Rules/Persona/PersonaLibrary';
import WorkOrdersFSMQueryOption from '../../../../SAPAssetManager/Rules/WorkOrders/ListView/WorkOrdersFSMQueryOption';
import WorkOrdersListViewQueryOption from '../../../../SAPAssetManager/Rules/WorkOrders/ListView/WorkOrdersListViewQueryOption';
import { WorkOrderLibrary } from '../../../../SAPAssetManager/Rules/WorkOrders/WorkOrderLibrary';
import WorkOrderListViewSetCaption from '../../../../SAPAssetManager/Rules/WorkOrders/WorkOrderListViewSetCaption';
import CommonLibrary from '../../../../SAPAssetManager/Rules/Common/Library/CommonLibrary';

export default async function WorkOrdersListViewQueryOptionWrapper(clientAPI) {

    if (CommonLibrary.getPageName(clientAPI) === 'WorkOrdersListViewPage') {
        // WorkOrderListViewSetCaption(clientAPI.getPageProxy());
    }

    const { triggeredFrom: trigger } = clientAPI.getAppClientData();
    const builder = WorkOrdersListViewQueryOption(clientAPI);

    /* =====================================================
       🔵 CHECKLIST FILTER (ONLY when coming from INSPECTIONS)
       ===================================================== */
    if (trigger === 'INSPECTIONS') {

        const checklistResults = await clientAPI.read(
            '/SAPAssetManager/Services/AssetManager.service',
            'EAMChecklistLinks',
            [],
            '$select=OrderId'
        );

        if (!checklistResults || checklistResults.length === 0) {
            // No checklist → return empty WO list
            builder.filter("OrderId eq '___NO_MATCH___'");
        } else {
            const checklistOrders = [];
            checklistResults.forEach(item => {
                if (item.OrderId && !checklistOrders.includes(item.OrderId)) {
                    checklistOrders.push(item.OrderId);
                }
            });

            const checklistFilter = checklistOrders
                .map(id => `OrderId eq '${id}'`)
                .join(' or ');

            builder.filter(checklistFilter);
        }
    }

    /* =====================================================
       EXISTING SMART INSPECTION FILTER (UNCHANGED)
       ===================================================== */
    if (trigger === 'WORK_ORDERS_OVP_TITLE') {

        const results = await clientAPI.read(
            '/SmartInspections/Services/SAM.service',
            'WorkOrderHeaderSet',
            []
        );

        const orders = [];
        (results || []).forEach(item => {
            if (!orders.includes(item.OrderNumber)) {
                orders.push(item.OrderNumber);
            }
        });

        let siFilter = '';
        if (orders.length === 0) {
            siFilter = "OrderId eq '1234564'";
        } else {
            siFilter = orders
                .map(id => `OrderId eq '${id}'`)
                .join(' or ');
        }

        builder.filter(siFilter);
    }

    /* =====================================================
       FSM PERSONA FILTER
       ===================================================== */
    if (PersonaLibrary.isFieldServiceTechnician(clientAPI)) {
        const fsmFilter = await WorkOrdersFSMQueryOption(clientAPI);
        if (!ValidationLibrary.evalIsEmpty(fsmFilter)) {
            builder.filter(fsmFilter);
        }
    }

    /* =====================================================
       WCM PERSONA FILTER
       ===================================================== */
    if (PersonaLibrary.isWCMOperator(clientAPI)) {
        const filterWCM = WorkOrderLibrary.getWCMWorkOrdersFilter(clientAPI);
        if (builder.hasFilter) {
            builder.filter().and(filterWCM);
        } else {
            builder.filter(filterWCM);
        }
    }

    return builder;
}
