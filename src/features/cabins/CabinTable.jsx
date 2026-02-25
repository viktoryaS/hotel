import { useQuery } from "@tanstack/react-query";
import styled from "styled-components";
import { getCabins } from "../../services/apiCabins";
import Spinner from "../../ui/Spinner";
import CabinRow from "../cabins/CabinRow";

const Table = styled.div`
  border: 1px solid var(--color-grey-200);

  font-size: 1.4rem;
  background-color: var(--color-grey-0);
  border-radius: 7px;
  overflow: hidden;
`;

const TableHeader = styled.header`
  display: grid;
  grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr;
  column-gap: 2.4rem;
  align-items: center;

  background-color: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--color-grey-600);
  padding: 1.6rem 2.4rem;
`;

function CabinTable() {
  // Используем Query то что идефецируеит все данные(можно использовать query c этим ключем то можно будет считывать данные из кеша)
const {
  isLoading,
  data: cabins,
  error,
} =  useQuery({
  queryKey: ['cabins'],
  // функция которая отвечает за извлечения данных из api которые мы запрашиваем из apiCabins
  queryFn: getCabins,
})
//теперь мы загружакем данные Query если загружаем то возвращаем
if(isLoading) return <Spinner />

if (error) return 'An error has occurred: ' + error.message

  return (
    // таблица
    <Table role="table">
      {/* загаловак */ }
      <TableHeader role="row">
        {/* зазделы */}
        {/* первый для картинок */}
        <div></div>
        <div>Cabin</div>
        <div>Capacity</div>
        <div>Price</div>
        <div>Discount</div>
        <div></div>
      </TableHeader>
      {/* паройдемся по каждому массиву домиков и выделим по одному ряду кабинок */}
      {cabins.map((cabin) => (<CabinRow cabin={cabin} key={cabin?.id} />))}
    </Table>
  )
}
export default CabinTable;