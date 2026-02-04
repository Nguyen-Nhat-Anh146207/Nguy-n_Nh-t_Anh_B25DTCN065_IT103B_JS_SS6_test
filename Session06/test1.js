let plice = [100, 200, 300, 400];

for( let i =0; i <= plice.length; i++){
    console.log( plice);
    
}
let sum=0;
for(let i =0; i < plice.length; i++){
    if(i %2 ==0){
        sum += plice[i];
    }
}
console.log("Tổng các phần tử trong mảng", sum);
