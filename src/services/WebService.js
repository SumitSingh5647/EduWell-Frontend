export const SERVER = "http://localhost:7979";
// https://chat.whatsapp.com/JeoCslPM1Zl9mYPAXxYshG
class WebService
{
    constructor()
    {
        this.URLS = {
            REGISTER : `${SERVER}/acrodesk/register`,
            LOGIN : `${SERVER}/acrodesk/login`,
            ASK_QUERY : `${SERVER}/auth/student/askquery`,
            STUD_QUERIES : `${SERVER}/auth/student/myqueries`,
            ALL_QUERIES : `${SERVER}/auth/faculty/queries`,
            SEND_ANSWERS : `${SERVER}/auth/faculty/sendanswer/`,
            CHANGE_QUERY_STATUS : `${SERVER}/auth/student/changestatus/`,
            UPLOAD_DOC : `${SERVER}/auth/faculty/uploaddoc`,
            FAC_DOC_LIST : `${SERVER}/auth/faculty/mydocs`,
            DOCS_LIST : `${SERVER}/auth/student/docslist`,
        }
    }

    postCall = async(url,data)=>
    {
        const res = await fetch(url,{
            method : 'POST',
            headers:{
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify(data)
        });
        const response = await res.json();
        return response;
    }

    postCallWithToken = async(url,data,token)=>
    {
        const res = await fetch(url,{
            method : 'POST',
            headers:{
                'Content-Type' : 'application/json',
                'Authorization' : `Bearer ${token}`
            },
            body : JSON.stringify(data)
        });
        const response = await res.json();
        return response;
    }

    getCallWithToken = async(url,token)=>
    {
        const res = await fetch(url,{
            headers:{
                'Authorization' : `Bearer ${token}`
            }
        });
        const response = await res.json();
        return response;
    }

    patchCallWithToken = async(url,token)=>
    {
        const res = await fetch(url,{
            method : 'PATCH',
            headers:{
                'Authorization' : `Bearer ${token}`
            }
        });
        const response = await res.json();
        return response;
    }

    postCallDocUpload= async(url,data,token)=>
    {
        const res = await fetch(url,{
            method : 'POST',
            headers:{
                'Authorization' : `Bearer ${token}`
            },
            body : data
        });
        const response = await res.json();
        return response;
    }
}

export default new WebService();