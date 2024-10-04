<script>
    export let productId = 100
</script>


<a href="/">Home</a>

<!-- <h1> Product List</h1>
<h2> Product First </h2>
<h3> Product Second</h3> -->

<h1><a href="/products/1"> products 1</a></h1>
<h1><a href="/products/2"> products 2</a></h1>
<h1><a href="/products/3"> products 3</a></h1>
<h1><a href={`/products/${productId}`}>Product {productId}</a></h1>

