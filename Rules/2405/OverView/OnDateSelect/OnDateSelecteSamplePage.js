export default function OnDateSelectSamePage(context) {

  const pageProxy = context.getPageProxy();
  const selectedDate = context.getSelectedDate();

  if (!selectedDate) {
    return;
  }

  // Store date in Page ClientData
  pageProxy.getClientData().SelectedDate = selectedDate;

  //  Force ObjectTable to refresh
  const sectionedTable = pageProxy.getControl('MainTable');
  sectionedTable.redraw();
}


// export default function OnDateSelectSamePage(context) {
//   const pageProxy = context.getPageProxy();
//   const selectedDate = context.getSelectedDate();

//   if (!selectedDate) {
//     return;
//   }

//   //  Calendar scrolled → clear data
//   if (!pageProxy.getClientData().IsUserSelection) {
//     pageProxy.getClientData().SelectedDate = null;
//     pageProxy.getControl('MainTable').redraw();
//     return;
//   }

//   //  User explicitly selected a date
//   pageProxy.getClientData().SelectedDate = selectedDate;

//   //  After selection, scrolling should clear again
//   pageProxy.getClientData().IsUserSelection = false;

//   pageProxy.getControl('MainTable').redraw();
// }
