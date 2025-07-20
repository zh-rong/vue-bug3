import {defineStore} from "pinia";
import {computed, ref} from "vue";

export const useBugStore = defineStore("bug", () => {
    const bugs = ref([]);
    const filterKeyword = ref('');
    const filterBugs = computed(() => {
        return bugs.value.filter(bug => bug.title.includes(filterKeyword.value));
    })
    const bugTotal = computed(() => bugs.value.length);
    const closedBugNum = computed(() => bugs.value.filter(bug => bug.status === '4').length);

    function setFilterKeyword(keyword) {
        filterKeyword.value = keyword;
    }

    return {bugs, filterBugs, bugTotal, closedBugNum, setFilterKeyword};
});