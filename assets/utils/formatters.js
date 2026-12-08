export const formatNumbers = (result) => {
    return result.num !== result.reduced ?  
    `${result.num}/${result.reduced}` : `${result.reduced}`
}