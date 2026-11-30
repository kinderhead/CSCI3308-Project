import { getList } from '#lib/list.remote.ts';
import axios from 'axios';
import qs from 'qs';


//     onLoad function that generates a kroger api access token and sorts list items that do and dont have UPCs

export async function load({ url }) {
    let listID = url.searchParams.get('id')?.toString().trim();
    let listOfItems = (await getList(listID!)).items
    let upcList: string[] = []
    let noKrogerID: string[] = []

    listOfItems.forEach((item) => {
        if(!item.kroger_id){
            noKrogerID.push(item.name)
        }
        else{
            upcList.push(item.kroger_id!)
        }
    })

    return { noKrogerID, upcList}
}


