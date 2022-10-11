export class APIUrl {
    //static webserviceUrl = 'http://192.168.1.120:8020/api';
    //  static webserviceUrl = 'http://mod.cyberconceptslk.com/api';
    //static webserviceUrl = 'http://127.0.0.1:8000/api/';
    // static webserviceUrl = 'http://10.0.2.2:8000/api';//This was the one 2022_09_21 for localhost
    static webserviceUrl = 'https://apps.modiescapps.lankacom.net/api';

}
/**
 * Points to note:
 * When the app url is changed, 
 *  if its the local host, 
 *      1. run the service, 2. run a postman script to fetch data, 3.  start npm
 *  If it's a hosted url, 1. Run the postaman script to fetc data 2. start npm
 * Do not have the "/" at the end of the URL - I took hours to realise that!!
 * 
 * ALSO, this is not linked to a git repo, why's that?
 * 
 */