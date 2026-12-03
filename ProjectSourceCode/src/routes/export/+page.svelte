<script lang="ts">
    import type { PageProps } from './$types';
    import { fetchKrogerItems } from "#lib/kroger.remote.js"
    import axios from 'axios';

    let error = $state(false);
    let success = $state(false);

    let { data }: PageProps = $props();

    // svelte-ignore state_referenced_locally
    let upcList: string[] = $state(data.upcList);

    // svelte-ignore state_referenced_locally
    let noKrogerID: string[] = $state(data.noKrogerID);

    function addToUPC(upc: string){
        upcList.push(upc)
        noKrogerID.splice(0,1)
    }

    async function exportToList() {
        const form = new FormData();
        for (const upc of upcList) {
            form.append('upc', upc);
        }
        try{
        await axios.post('/export?/addToCart', form);
        success=true
        }
        catch(e){
            error=true
        }
    }

</script>
<div style="display: grid; grid-template-columns: minmax(0, 1fr); place-items: center; min-height: calc(100dvh - 7.5rem); padding: 1rem; box-sizing: border-box;padding-bottom: 4.5rem">
    <div class="card shadow-sm bg-white rounded" style="width: 100%; max-width: 40rem; padding: 1rem; box-sizing: border-box; overflow-wrap: anywhere; padding-bottom: 4rem;">
        <div class="container col" style="width: 100%; justify-content: center; text-align: center; display: flex; align-items: center;">
            <h3>Export to Kroger</h3>
        </div>
        {#if noKrogerID.length > 0}
        <div class="container col" style="display: flex; align-items: center;">
            <h6>“{noKrogerID[0]}” has no associated item, choose one from below:</h6>
        </div>
        
        {#await fetchKrogerItems(noKrogerID[0])}
        <div class="container" style="width: 100%; justify-content: center; text-align: center; display: flex; align-items: center;">
            <p>Searching Kroger…</p>
        </div>
        {:then result}
            {#each result.data as item}
                <div class="row" style="justify-content: center; align-items: center; display:flex;padding-bottom: 5px; outline-color: darkgrey; outline-width: 1px;">
                        <!--  column div for item picture   -->
                        <div class="col-md-auto d-flex justify-content-center align-items-center" style="width:auto;">
                            <img
                                src={`https://www.kroger.com/product/images/large/front/${item.upc}`}
                                class="card-img-top"
                                alt="item"
                                style="height:auto;width:100px"
                            />
                        </div>

                        <!--   column div for item name  -->
                        <div class="col-md">
                            <div class="card-body">
                                <h6 class="card-title">{item.description}</h6>
                                <button class="btn btn-primary" onclick={() => addToUPC(item.upc)}>Use Item</button>
                            </div>
                        </div>
                    </div>
                    
            {:else}
            <div class="container" style="width: 100%; justify-content: center; text-align: center; display: flex; align-items: center;">
                <p>Kroger returned no matches for “{noKrogerID[0]}”.</p>
            </div>
            {/each}
            <div class="container" style="width: 100%; justify-content: center; text-align: center; display: flex; align-items: center;">
                <button class="btn btn-secondary" style="width:fit-content" onclick={()=> noKrogerID.splice(0,1)}>Skip this Item</button>
            </div>
        {:catch error}
            <p>Search failed: {error.message}</p>
        {/await}
    {:else}
    <div class="container" style="width: 100%; justify-content: center; text-align: center; display: flex; align-items: center;">
        <h6 style="padding: 5rem;">All items compiled sucessfully!</h6>
    </div>
    <div class="container" style="width: 100%; justify-content: center; text-align: center; display: flex; align-items: center;">
        <button class="btn btn-primary" onclick={async () => exportToList()}>Export to List</button>
    </div>
    <div class="container" style="width: 100%; justify-content: center; text-align: center; display: flex; align-items: center;">
        {#if success}
        <p style="color: #198754;padding-top:1rem">Export Successful!</p>
        {:else if error}
        <p style="color:red;padding-top:1rem">Export Failed, please try again soon</p>
        {/if}
    </div>
    {/if}
    <p></p>
    </div>
</div>