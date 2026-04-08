
export default function CalendarOnLoaded(clientAPI) {
  const pageProxy = clientAPI.getPageProxy();

  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  const todayStr = `${year}-${month}-${day}`;

  // Set default selected date as today
  pageProxy.getClientData().SelectedDate = todayStr;

  //  Refresh ObjectTable to load today's WOs
  const table = pageProxy.getControl('MainTable');
  table.redraw();
}

