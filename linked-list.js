export class linkedList{
    constructor(){
        this.head = null;
    }

    getHead(){
        return this.head ? this.head.value : undefined;
    }

    append(value){
        let currentnode = new node(value);
        if (this.getHead() === undefined){
            this.head = currentnode;
            return
        } else{
            noderec(this.head)
            // console.log(this.head);
        }

        function noderec(node){
            if(node.nextNode === null){
                node.nextNode = currentnode;
                return;
            }
            noderec(node.nextNode)
        }
    }

    prepend(value){
        const newnode = new node(value);
        const currentnode = this.head;
        this.head = newnode;
        newnode.nextNode = currentnode;
    }

    size(){
        function sizerec(node){
            if(node === null){
                return 0
            } return 1 + sizerec(node.nextNode)
        }
        return sizerec(this.head);
    }

    tail(){

        function tailrec(node){
            if(node.nextNode === null){
                return node
            } return tailrec(node.nextNode);
        }
        if(this.head === null){
            return undefined
        } return tailrec(this.head)
    }

    at(index){

        function atRec(node, newindex = index){
        if(newindex === 0){
            return node
        } newindex--
        return atRec(node.nextNode, newindex)
    }
    if(this.head === null){
        return undefined;
    } return atRec(this.head, index);
    }

    pop(){
        if(this.head === null){
            return undefined;
        }
        const head = this.head.value;
        this.head = this.head.nextNode;
        return head;
    }

    contains(value){

        function containsRec(node){
            if (node === null){
            return false
            } if (value === node.value){
                return true;
            } return containsRec(node.nextNode)
        }

        if(this.head === null){
            return false
        }
        return containsRec(this.head);
    }

    findIndex(value){

        function findIndexRec(node, index = 0){
            if(node === null){
                return -1
            }else{ 
                if(node.value === value){
                return index
            } else{ 
                index += 1 
                return findIndexRec(node.nextNode, index)
            }
        }
    }
       return  findIndexRec(this.head)
    }

    tostring(){

        function toStringRec(node){
            if(node === null){
                return null;
            } else {
                return `(${node.value}) -> ${toStringRec(node.nextNode)}`
            }
        }
        if (this.head === null){
            return "";
        } return toStringRec(this.head)
    }

    insertAt(index, value){
        if(index === 0) this.prepend(value);
        else if (index > this.size())throw new RangeError("Index out of bound");
         else {
        const foundvalue = this.at(index);
        const newNode = new node(value);
        newNode.nextNode = foundvalue;
        const prevIndex = index-1;

        function prevnode (node, index){
            if(index < 0) throw new RangeError("Index out of bound")
            if(index === 0){
                return node;
            } index -- 
            return prevnode(node.nextNode, index);
        }

        const prevNode = prevnode(this.head, prevIndex);
        prevNode.nextNode = newNode;
    }
    }
    removeAt(index){
         if(index === 0) this.pop();
        else if (index > this.size())throw new RangeError("Index out of bound");
         else {
        const targetnode = this.at(index);
        const prevIndex = index-1;

         function prevnode (node, index){
            if(index < 0) throw new RangeError("Index out of bound")
            if(index === 0){
                return node;
            } index -- 
            return prevnode(node.nextNode, index);
        }
        const prevNode = prevnode(this.head, prevIndex);
        prevNode.nextNode = targetnode.nextNode
    }

    }

}
class node{
    constructor(value = null, nextNode = null){
        this.value = value;
        this.nextNode = nextNode;
    }
}