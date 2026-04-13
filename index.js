let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];// 10 elements

for(let i=0; i< arr.length; i++){
  console.log(arr[i])
}

<section id="todo" class="col s12 container">

  <div class="card" >
    <div class="card-content">
      <span class="card-title">Create Todo</span>
      <form name="addForm">
        <div class="input-field">
          <input type="text" name="addText" placeholder="enter to-do" class="materialize-textarea" />
          <label for="addText">Enter todo Text</label>
        </div>
        <input class="btn white-text" type="submit" value="SAVE" />
      </form>
    </div>
  </div>

  <ul class="collection with-header" id="result"></ul>
  </section>