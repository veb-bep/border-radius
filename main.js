const elInput1 = document.querySelector('.input1')
const elInput2 = document.querySelector('.input2')
const elInput3 = document.querySelector('.input3')
const elInput4 = document.querySelector('.input4')
const elBox = document.querySelector('.box')

elInput1.addEventListener('input', () => {
   elBox.style.borderTopLeftRadius = elInput1.value + "px"
}) 
elInput2.addEventListener('input', () => {
    elBox.style.borderTopRightRadius = elInput2.value + "px"
})
elInput3.addEventListener('input', () => {
    elBox.style.borderBottomLeftRadius = elInput3.value + "px"
})
elInput4.addEventListener('input', () => {
    elBox.style.borderBottomRightRadius = elInput4.value + "px"
})