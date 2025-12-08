import { ImageItem, TabItem } from '../utils/types';

// 导入本地图片资源
import img1 from '../../assets/image-1.jpg';
import img2 from '../../assets/image-2.jpg';
import img3 from '../../assets/image-3.jpg';
import img4 from '../../assets/image-4.jpg';
import img5 from '../../assets/image-5.jpg';
import img6 from '../../assets/image-6.jpg';
import img7 from '../../assets/image-7.jpg';
import img8 from '../../assets/image-8.jpg';
import img9 from '../../assets/image-9.jpg';
import img10 from '../../assets/image-10.jpg';
import img11 from '../../assets/image-11.jpg';

export const MockImageList: ImageItem[] = [
    // --- Tab 0: 城市脉搏 (4 项, 索引 0-3) ---
    { imgUrl: img1, tabIndex: 0, },
    { imgUrl: img2, tabIndex: 0 },
    { imgUrl: img3, tabIndex: 0 },
    { imgUrl: img4, tabIndex: 0 },

    // --- Tab 1: 自然之声 (2 项, 索引 4-5) ---
    { imgUrl: img5, tabIndex: 1 },
    { imgUrl: img6, tabIndex: 1 },

    // // --- Tab 2: 运动时刻 (5 项, 索引 6) ---
    { imgUrl: img7, tabIndex: 2 },

    // // --- Tab 3: 美味生活 (3 项, 索引 7-10) ---
    { imgUrl: img8, tabIndex: 3 },
    { imgUrl: img9, tabIndex: 3 },
    { imgUrl: img10, tabIndex: 3 },
    
    // // --- Tab 4: 创意抽象 (1 项, 索引 11) ---
    { imgUrl: img11, tabIndex: 4 },
];

export const MockTabList: TabItem[] = [
    {
        title: '城市脉搏',
        firstImageIndex: 0, 
    },
    {
        title: '自然之声',
        firstImageIndex: 4,
    },
    {
        title: '运动时刻',
        firstImageIndex: 6,
    },
    {
        title: '美味生活',
        firstImageIndex: 7,
    },
    {
        title: '创意抽象',
        firstImageIndex: 11
    },
];
