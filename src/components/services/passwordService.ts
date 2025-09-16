export default function generatePass(){
    let password: string = ''
    let characteres:string = 'aA@1234567890qwertyuiopsdfghjklçzxcvbnmMNBVCXZSDFGHKLOETY!#$%¨&*'
    let passwordLength = 8

    for(let i = 0; i<8; i++){
        password += characteres.charAt(
            Math.floor(Math.random() * characteres.length)
        )
    }


    return password
}