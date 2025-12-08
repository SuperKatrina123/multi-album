import { TabItem } from "@/utils/types";
import { View, Text, ScrollView } from "@tarojs/components";
import React, { memo, useRef } from "react";

interface ITabSelectorProps {
    tabList: TabItem[];
    activeTabIndex: number;
    onTabChange: (index: number) => void;
}

/**
 * 仅负责Tab的UI渲染和点击事件回调
 * 1. 设置Tab最大宽度为容器宽度的75%
 * 2. 使用 ScrollView 统一实现 Tab 导航的水平滚动
 * 
 * ScrollView的官方Tips:https://docs.taro.zone/docs/components/viewContainer/scroll-view
*/
const TabSelector: React.FC<ITabSelectorProps> = ({ tabList, activeTabIndex, onTabChange }) => {
    // TODO: 优化: 实现Tab切换时的自动滚动
    const scrollRef = useRef(null);
    const scrollIntoViewId = `tab-item-${activeTabIndex}`;

    return <View className='tab-selector-bar'>
        {/* ScrollView实现水平滚动 */}
        <ScrollView
          ref={scrollRef}
          className='tab-list-wrapper'
          scrollX // 开启横向滚动
          enhanced // 开启增强模式，提升滚动性能
          scrollWithAnimation // 滚动时带动画效果
          scrollIntoView={scrollIntoViewId} // 滚动到当前激活的Tab
          showScrollbar={false} // 不显示滚动条
        >
            {
            tabList.map((tab, index) => (
                <View
                  key={index}
                  id={`tab-item-${index}`}
                  className={`tab-item ${index === activeTabIndex ? 'active' : ''}`}
                  onClick={() => onTabChange(index)}
                >
                    <Text>{tab.title}</Text>
                </View>
            ))
        }
        </ScrollView>
    </View>;
}


export default memo(TabSelector);