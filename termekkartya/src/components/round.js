function round(ar, akcio){
    return Math.round((ar*(1-akcio/100)/10)*10)
}

export default round