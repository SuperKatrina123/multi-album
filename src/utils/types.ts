export interface ImageItem {
    imgUrl: string;
    videoUrl?: string;
    tabIndex: number; // 对应的tab索引
}

export interface TabItem {
    title: string;
    firstImageIndex: number; // 该tab对应的第一张图片在imgList中的索引
}