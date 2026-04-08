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

