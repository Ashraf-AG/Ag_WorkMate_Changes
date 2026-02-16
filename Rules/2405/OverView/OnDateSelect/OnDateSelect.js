/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default function OnDateSelect(context) {

  const selectedDate = context.getSelectedDate();

  // Ignore empty / auto triggers
  if (!selectedDate) {
    return;
  }

  context.evaluateTargetPath('#Application/#ClientData')
    .SelectedWorkOrderDate = selectedDate;

  return context.executeAction(
    '/SmartInspections/Actions/2405/ToCalenderWorkOrderList.action'
  );
}