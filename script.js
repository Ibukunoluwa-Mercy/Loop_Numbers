
for (let i =1; i <= 150; i ++) {
    console.log(i)
    
    if (i % 3 == 0 && i % 5 == 0) {
        console.log(`${i} fizz buzz`);
        show.innerHTML += `<p style ="color: #10f">${i} fizz buzz</p>`
    } else if (i % 3 == 0) {
        console.log(`${i} fizz`);
        show.innerHTML += `<p style= "color: #f00">${i} fizz</p>`

    } else if (i % 5 == 0) {
        console.log(`${i} buzz`);
        show.innerHTML += `<p style ="color: #f0f">${i} buzz</p>`
        
    } else {
        console.log(`${i} neither fizz nor buzz`);
        show.innerHTML += `<p style ="color: #675; font-weight: bold; background-color: #f0f0f0; padding: 5px; border-left: 4px solid #675;">${i} neither fizz nor buzz</p>`
    }  
}

