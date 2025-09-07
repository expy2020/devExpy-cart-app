
export const getTotal = (cart) => {
    let amount = 0
    let subtotal = 0


    cart.forEach((item) => {
        subtotal += item.price * item.amount
        amount += item.amount
    
    })
    return { subtotal: parseFloat(subtotal.toFixed(2)), amount };
}