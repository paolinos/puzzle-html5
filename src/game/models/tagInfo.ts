
export interface TagData {
    value: number;
    isInternal:() => boolean;
}

export class TagInfo{
    constructor(
        public readonly name:number,
        private tags:number[]=[],
        private tagCollision:Record<string, TagData>={}
    ){
        this.tags = this.tags.sort((a, b) => a - b);
    }

    getTagCollision(value:string | number):TagData{
        return this.tagCollision[value.toString()];
    }

    getTagCollisionByValue(value:number):{ side: string; data: TagData } | undefined {
        for (const [side, data] of Object.entries(this.tagCollision)) {
            if (data.value === value) {
                return { side, data };
            }
        }
        return undefined;
    }

    removeTag(value:number):void{
        const pos = this.tags.indexOf(value);
        if(pos >= 0){
            this.tags.splice(pos, 1);
            for (const [side, data] of Object.entries(this.tagCollision)) {
                if (data.value === value) {
                    delete this.tagCollision[side];
                }
            }
        }
    }

    check(tagsInfo:TagInfo):number|null {
        const pos = tagsInfo.tags.indexOf(this.name);
        return pos >= 0 ? tagsInfo.tags[pos] : null;
    }
}