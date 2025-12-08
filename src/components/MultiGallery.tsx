import { ImageItem, TabItem } from "@/utils/types";
import React, { useMemo } from "react";
import { View } from "@tarojs/components";
import TabSelector from "./TabSelector";
import VirtualizedCarousel from "./core/VirtualizedCarousel";
import './style.scss';

interface MultiGalleryProps {
    imgList: ImageItem[];
    tabList: TabItem[];
    initialTabIndex?: number;
}

const MultiGallery: React.FC<MultiGalleryProps> = ({ imgList, tabList, initialTabIndex }) => {
    // 当前激活的Tab索引
    const [activeTabIndex, setActiveTabIndex] = React.useState<number>(initialTabIndex || 0);
    // 当前激活的图片索引
    const [activeImageIndex, setActiveImageIndex] = React.useState<number>(0);

    // Tab切换处理函数
    const handleTabChange = (index: number) => {
        setActiveTabIndex(index);
        // 切换Tab时，重置图片索引为该Tab的第一张图片
        const newActiveImgIndex = tabList[index]?.firstImageIndex || 0;
        setActiveImageIndex(newActiveImgIndex);
    }

    // 滑动处理
    const handleCarouselChange = (newIndex: number) => {
        console.log('更新====', newIndex)
        setActiveImageIndex(newIndex);      
        // 根据图片索引更新Tab索引
        const newActiveTabIndex = imgList[newIndex]?.tabIndex || 0;
        // 一点小小优化
        if (newActiveTabIndex !== activeTabIndex) {
            setActiveTabIndex(newActiveTabIndex);
        }
    }

    return (
        <View className='multi-gallery-container'>
            {/* Tab选择器 */}
            <TabSelector
              tabList={tabList}
              activeTabIndex={activeTabIndex}
              onTabChange={handleTabChange}
            />
            {/* 核心轮播组件 */}
            <VirtualizedCarousel
              key={activeTabIndex} // 确保在Tab切换时Carousel强制update
              activeIndex={activeImageIndex}
              galleryData={imgList}
              handleCarouselChange={handleCarouselChange}
            />
        </View>
    )
}


export default MultiGallery;