//สร้างอาเรย์ employees: Employee[ ] กำหนดข้อมูลของพนักงานอย่างน้อย 3 คน
//ประกาศ Employee เป็น Interface 
//ประกาศตัวแปรใน Employee มีข้อมูล: id, name, position, salary 
//เขียนฟังก์ชัน findEmployeeByName
//แสดงผลข้อมูลพนักงานทั้งหมด 
//แสดงผลการค้นหาพนักงาน 
interface Employee {id: number; name: string; position?: string; salary?: number;}

let employees: Employee[] = [
    {id: 1, name: "Alice", position: "Manager", salary: 100},
    {id: 2, name: "Bob", position: "Developer", salary: 80},
    {id: 3, name: "Charlie", position: "Designer", salary: 70}
];
function findEmployeesByName(name: string): Employee | undefined {
    return employees.find(employee => employee.name === name);
    
}
console.log("All employees:");
employees.forEach(emp => console.log(emp));

const searchName = "Bob";
const found = findEmployeesByName(searchName);
console.log(`\nSearch result for "${searchName}":`);
console.log(found ? found : "Employee not found");

