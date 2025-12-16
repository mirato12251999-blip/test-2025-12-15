import { useState } from 'react';
import styles from './main.module.css';

interface listProps {
    item: string;
    status: boolean;
}

export const Main = () => {
    const [lists, setLists] = useState<listProps[]>([]);
    const [list, setList] = useState<string>('');
    const [focus, setFocus] = useState<boolean>(true);


    const handleAddClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        setLists([...lists, { item: list, status: false }]);
        setList('');
        setFocus(true);
    }

    const handleStatus = (idx: number) => {
        const newLists = lists.map((item, index) => {
            if (index === idx) {
                return { ...item, status: !item.status };
            }
            return item;
        });
        setLists(newLists);
    }

    return (
        <div className={styles['main']}>
            <div className={styles['input-container']}>
                <input className={styles['input']} onChange={(e) => { setList(e.target.value); setFocus(false) }} value={list} autoFocus={focus} />
                <button className={styles['button']} onClick={(e) => handleAddClick(e)}>Insert</button>
            </div>
            <div className={styles['list-field']}>
                {lists.map((item, index) => (
                    <div key={index} className={styles['list-item']} onClick={() => handleStatus(index)}>{!item.status ? "to do " + item.item : "done " + item.item}</div>
                ))}
            </div>
        </div>
    );
}