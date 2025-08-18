import axios from "axios";
let URL = 'https://apichallenges.herokuapp.com/';

export class ApiTodosService {
    constructor (option) {
        this.option = option;
    }
    async get(headers){
        const response = await axios.get(`${URL}todos`, {headers: headers} );
        return response;
}
async wrongGet(headers){
    const response = await axios.get(`${URL}todo`, {headers: headers});
    return response
}
async toGetWhitID(headers){
    const response = await axios.get(`${URL}todos/4`, {headers: headers});
    return response
}
async toGetWhitNonExsistingID(headers){
    const response = await axios.get(`${URL}todos/777`, {headers: headers});
    return response
}
async toGetDoneTusks(headers){
    const response = await axios.get(`${URL}todos?doneStatus=true`, {headers: headers});
    return response
}
}