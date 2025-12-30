async function getuser() {

    let ouput = document.getElementById('rslt')

    let input = document.getElementById("input").value;




    

    let api = `https://api.github.com/users/${input}`;

    // console.log(api)

    let res = await fetch(api);

    // console.log("res", res)

  let data = await res.json();

  console.log(data);
//   console.log(data.name)

if(data.message === 404) {

    console.log(data);

    alert("user not found!")
    return;


} 



    ouput.innerHTML = `
     <div class="img"><img src="${data.avatar_url}" alt=""></div>
         <div class="deatils_div">
         <h3>${data.login}</h3>
         <p><span>followers</span>: ${data.followers}</p>
         <p><span>Public repo</span>: ${data.public_repos}</p>
            </div>
    `






  






}