/**
 * Describe this function...
  * @param {IClientAPI} clientAPI
 */

// export default function CalendarWOFilter(context) {
    
//   const selectedDate =
//         context.evaluateTargetPath('#Application/#ClientData').SelectedWorkOrderDate;

//  alert(`This Date in filter page\n${selectedDate}`);

//     if (!selectedDate) {
//         return "";
//     }

//     // Extract yyyy-MM-dd
//     const dateObj = new Date(selectedDate);

// const year = dateObj.getFullYear();
// const month = String(dateObj.getMonth() + 1).padStart(2, '0');
// const day = String(dateObj.getDate()).padStart(2, '0');

// const date = `${year}-${month}-${day}`;

// alert(`Filtering DateTime : ${date}`);
// return `$filter=DueDate ge datetime'${date}T00:00:00' and DueDate le datetime'${date}T23:59:59'`;
// // return `$filter=DueDate eq datetime'${date}T00:00:00'`;
// // return `$filter=DueDate eq datetime'${date}T00:00:00' or DueDate eq datetime'${date}T23:59:59'`;

// }

export default function CalendarWOFilter(context) {

  const selectedDate =
    context.getPageProxy().getClientData().SelectedDate;

  if (!selectedDate) {
    return "$filter=false"; // show nothing initially
  }

  const dateObj = new Date(selectedDate);

  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');

  const date = `${year}-${month}-${day}`;

  return `$filter=DueDate ge datetime'${date}T00:00:00'
          and DueDate le datetime'${date}T23:59:59'`;
}
