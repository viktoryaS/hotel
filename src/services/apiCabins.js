import supabase from "./supabase";

export async function getCabins() {

const { data,  error } = await supabase
.from('cabins')
.select('*')

if(error) {
    console.error(error);
    throw new Error('Кабыны не могут быть загружены')
}
console.log(data, "ffff");
return data;
}

// удаляем выбраную кабину и обновляем интефейс 
export async function deleteCabin(id) {
    const { data,error } = await supabase
      .from('cabins')
      .delete()
      .eq('id', id)

      if(error) {
        console.error(error);
        throw new Error('Cabins couid not be deleted')
    }
    return data;
    }