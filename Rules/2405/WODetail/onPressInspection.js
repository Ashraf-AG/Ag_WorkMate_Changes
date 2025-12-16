/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */

import SIDetailAction from "./SIDetailAction";

export default function onPressInspection(clientAPI) {
    SIDetailAction(clientAPI, "WO_NOTIFICATION");
}
