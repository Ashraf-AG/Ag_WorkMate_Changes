/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default function NotificationsListViewNav(clientAPI) {
    return clientAPI.executeAction('/SmartInspections/Actions/2405/NotifListView.action');
}
