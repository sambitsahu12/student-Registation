@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');

*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Roboto", sans-serif;
}
body{
    background: #1a4071;
    display:flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}
.container{
    width: 400px;
    display:flex;
    justify-content: center;
    align-items: center;
}
.card{
    width: 100%;
    background: #fff;
    padding: 30px 40px;
    border-radius: 10px;
    box-shadow: 0 5px 10px rgba(0,0,0,0.1);
}
.card h1{
    font-size: 2em;
    color: #1a4071;
    text-align: center;
    margin-bottom: 20px;
}
.card p{
    font-size: 1em;
    color: #1a4071;
    text-align: center;
    margin-bottom: 20px;
}
.from-group{
    margin-bottom: 20px;
}
input,select{
    width: 100%;
    padding: 10px;
    border: 1px solid #1a4071;
    border-radius: 5px;
    font-size: 1em;
}
input:focus,select:focus{
    outline: none;
    border-color: #71311a;
}
button{
    width: 100%;
    padding: 10px;
    background: #1a4071;
    color: #ffffff;
    border: none;
    border-radius: 5px;
    font-size: 1em;
    cursor: pointer;
}