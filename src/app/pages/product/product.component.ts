import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';

import {
HttpClient
}
from '@angular/common/http';

@Component({
selector:'app-product',
imports:[FormsModule,CommonModule],
templateUrl:'./product.component.html',
styleUrl:'./product.component.css'
})



export class ProductComponent {

constructor(private http:HttpClient){

this.loadData();


this.records=JSON.parse(localStorage.getItem('records') || '[]');

}

productName='';
companyName='';
modelName='';
quantity='';
customerName='';

search='';

currentPage=1;

itemsPerPage=10;

products=[
'Laptop',
'Mobile',
'Monitor'

];

companies=[
'Dell',
'Samsung',
'LG'

];

models=[
'Inspiron',
'S24',
'UltraGear'

];

records:any[]=[];


save(){

const obj={
product:this.productName,
company:this.companyName,
model:this.modelName,
quantity:this.quantity,
customer:this.customerName
};

let oldData=JSON.parse(localStorage.getItem('records') || '[]');


oldData.push(obj);


localStorage.setItem('records',JSON.stringify(oldData));


this.records=oldData;

this.clear();

}


clear(){

this.productName='';

this.companyName='';

this.modelName='';

this.quantity='';

this.customerName='';

}


delete(index:number){

this.records.splice(index,1);

}


edit(index:number){

const r=this.records[index];

this.productName=r.product;

this.companyName=r.company;

this.modelName=r.model;

this.quantity=r.quantity;

this.customerName=r.customer;

this.records.splice(index,1);

}

loadData(){

this.http.get<any[]>('assets/products.json')
.subscribe(data=>{

this.products=[...new Set(data.map(x=>x.product))];

this.companies=[...new Set(data.map(x=>x.company))];

this.models=[...new Set(data.map(x=>x.model))];

});

}


get filteredRecords(){

return this.records.filter(x=>

x.customer
.toLowerCase()
.includes(
this.search.toLowerCase()
)

);

}


get paginatedRecords(){

const start=

(this.currentPage-1)

*

this.itemsPerPage;

return this.filteredRecords
.slice(
start,
start+this.itemsPerPage
);

}


changePage(page:number){

this.currentPage=page;

}



}

