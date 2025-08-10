function createCard(title, cname, views, month, time, thumbnail) {
  let viewno
if (views< 1000000){
   viewno=views/1000 + "K";
}
else if(views>1000000){
  viewno=views/1000000 + "M";
}
else{
  viewno=views/1000 + "K";
}

  let html= `<div class="card">
            <div class="img">
              <img src="${thumbnail}">
                <div class="caps">
                    <p>${time}</p>
                </div>
            </div>
            <div class="txt">
                <h1>${title}</h1>
                <p>${cname} . ${viewno} views . ${month} ago</p>
            </div>
        </div>`

document.querySelector(".cont").innerHTML= document.querySelector(".cont").innerHTML + html
}


createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 560000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")
createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 560000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")