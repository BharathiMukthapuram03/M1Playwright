import XLSX from "xlsx"
function excelUtility(file_path,i) {
  let workbook = XLSX.readFile(file_path);
  console.log(workbook.SheetNames);
  // let sheet = workbook.Sheets["Campaigns"] //! by using sheet name
  let sheet = workbook.Sheets[workbook.SheetNames[i]]; //! by using index
  let Data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
  return Data
}
export default excelUtility