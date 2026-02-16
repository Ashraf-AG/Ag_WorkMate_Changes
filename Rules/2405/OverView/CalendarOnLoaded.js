
// export default function CalendarOnLoaded(clientAPI) {
//   const pageProxy = clientAPI.getPageProxy();

//   // DO NOT preselect anything initially
//   pageProxy.getClientData().SelectedDate = null;
// }not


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


// export default function CalendarOnLoaded(clientAPI) {
//   const pageProxy = clientAPI.getPageProxy();

//   const today = new Date();
//   const y = today.getFullYear();
//   const m = String(today.getMonth() + 1).padStart(2, '0');
//   const d = String(today.getDate()).padStart(2, '0');

//   // Initial load → today selected
//   pageProxy.getClientData().SelectedDate = `${y}-${m}-${d}`;

//   // Allow selection only for first load
//   pageProxy.getClientData().IsUserSelection = true;

//   pageProxy.getControl('MainTable').redraw();
// }



