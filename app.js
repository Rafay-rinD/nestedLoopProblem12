
var arr = [
    [1,2,3,4,5],
    [6,7,8,9,10],
    
]
var sum = 0;
var count = 0;
for(var i=0; i<arr.length; i++){
    for(var j=0; j<arr[i].length; j++){
        sum = sum + arr[i][j];
        count++;
    }
}
console.log(sum / count);