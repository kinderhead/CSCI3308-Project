<script lang="ts">
    import type { PageProps } from './$types';
    import { fetchKrogerItems } from "#lib/kroger.remote.js"
    import axios from 'axios';

    let { data }: PageProps = $props();

    // svelte-ignore state_referenced_locally
    let accessToken = data.accessToken

    // svelte-ignore state_referenced_locally
    let userCode : string = data.code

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

        await axios.post('/export?/addToCart', form);
    }

</script>

<div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); height: auto; width: auto">
    <div class="card shadow-sm p-6 mb-7 bg-white rounded" style="width: 90%; height: 5%; padding: 1rem; border-radius: 3rem;align-items: center;">
    <h3>Export to Kroger</h3>
    {#if noKrogerID.length > 0}
    <h6>“{noKrogerID[0]}” has no associated item, choose one from below:</h6>

    {#await fetchKrogerItems(noKrogerID[0])}
        <p>Searching Kroger…</p>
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
            <p>Kroger returned no matches for “{data.noKrogerID[0]}”.</p>
        {/each}
    {:catch error}
        <p>Search failed: {error.message}</p>
    {/await}
{:else}
    <h6>All items compiled sucessfully!</h6>

    <button class="btn btn-primary" onclick={async () => exportToList()}>Export to List</button>
{/if}
















    </div>
</div>