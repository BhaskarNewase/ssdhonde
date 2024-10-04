<script>
    import { goto, beforeNavigate,afterNavigate  } from '$app/navigation'

    const handleClick = () =>{
        console.log('Place this order')
        goto ('/products');
        // goto('/products', {replaceState:true});
    }

    beforeNavigate((navigation)=>{
        console.log({before:navigation})
    })

    afterNavigate((navigation)=>{
        console.log({after:navigation})
    })
</script>

<button on:click={handleClick}>Place order</button>

<!-- <a href="/button">button</a> -->

<h1>Hello</h1>

