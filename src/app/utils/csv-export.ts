import { Employee } from "../models/employee.model";
export function exportToCsv(filename: string, rows: Employee[]) {
if (!rows || !rows.length) return;
const headers = ['id','name','email','department','dateOfJoining'];
const csv = [headers.join(',')]
.concat(rows.map(r => [r.id, escapeCsv(r.name), r.email, r.department, r.dateOfJoining].join(',')))
.join('\n');


const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
const link = document.createElement('a');
const url = URL.createObjectURL(blob);
link.setAttribute('href', url);
link.setAttribute('download', filename);
link.style.visibility = 'hidden';
document.body.appendChild(link);
link.click();
document.body.removeChild(link);
}


function escapeCsv(val: string) {
if (val == null) return '';
if (val.includes(',') || val.includes('\"') || val.includes('\n')) {
return '"' + val.replace(/\"/g, '""') + '"';
}
return val;
}