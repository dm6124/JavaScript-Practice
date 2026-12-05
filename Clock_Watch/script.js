let invoiceNumber = 111111111;

let invoice = "INV-" + String(invoiceNumber).padStart(6, "0");

console.log(invoice);