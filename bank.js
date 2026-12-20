function paper(set){
let q=[],n=set+2
function add(t,...a){q.push([t,a])}
function groups(data,prefix='Which option matches this description? '){
for(let line of data.trim().split('\n')){
let pairs=line.split('|').map(x=>x.split(':'))
if(pairs.length!==4||pairs.some(x=>x.length!==2))throw Error(line)
for(let i of [set,set+2])add(prefix+pairs[i][1],pairs[i][0],...pairs.filter((_,j)=>j!==i).map(x=>x[0]))
}}
groups(`
Stack:Supports nested function calls in LIFO order|Queue:Processes requests in arrival order|Heap:Provides efficient access to the highest priority item|Hash table:Uses a key-derived bucket index
Inorder:Visits a BST in sorted order|Postorder:Visits both children before the parent|Preorder:Visits root, left subtree, then right subtree|Level order:Visits nodes by increasing depth
BFS:Finds minimum edge counts from one source in an unweighted graph|Kruskal:Builds an MST by joining components with light edges|Dijkstra:Greedily settles shortest distances with nonnegative weights|Floyd–Warshall:Uses successive intermediate vertices for all-pairs shortest paths
Merge sort:Combines sorted halves using a linear merge|Quick sort:Partitions around a pivot|Insertion sort:Extends a sorted prefix by placing each next element|Selection sort:Repeatedly swaps the smallest remaining item into position
O(1):Tight worst-case time for array indexing|O(log n):Tight worst-case time for binary search|O(n):Tight time to sum an unsorted array|O(n log n):Tight worst-case time for standard merge sort
Greedy:Commits to a locally best choice at each step|Dynamic programming:Tabulates solutions to overlapping subproblems|Backtracking:Abandons infeasible partial solutions in a search tree|Divide and conquer:Recursively solves independent parts and combines results
AVL tree:Restricts every node’s subtree height difference to at most one|B+ tree:Stores all record pointers in linked leaves|Trie:Branches on successive characters of a key|Segment tree:Supports range sums and point updates in logarithmic time
malloc:Allocates uninitialised storage in C|calloc:Allocates an array and sets its bytes to zero|realloc:Changes the size of an existing allocation|free:Releases dynamically allocated storage
static:Preserves a block variable’s value between calls in C|extern:Declares a variable defined in another translation unit|const:Prevents assignment through a qualified lvalue|volatile:Signals that a value may change outside normal program flow
Encapsulation:Bundles state with methods and restricts direct access|Inheritance:Derives a new class from an existing one|Polymorphism:Lets one interface dispatch to different implementations|Abstraction:Exposes essential operations while omitting implementation detail
Overloading:Same method name with different parameter lists in Java|Overriding:Subclass replaces an inherited instance method implementation|Constructor:Initialises an instance when created|Garbage collector:Automatically reclaims unreachable heap objects
FCFS:Non-preemptive scheduling in arrival order|Round robin:Rotates ready processes after a time quantum|SRTF:Preempts for a job with less remaining CPU time|Priority scheduling:Chooses the ready task with the highest assigned urgency
Paging:Divides virtual memory into equal-sized pages|Segmentation:Uses variable-sized logical regions|Thrashing:Spends most time servicing page faults|Compaction:Moves allocated blocks to combine free holes
FIFO:Evicts the earliest loaded page regardless of use|LRU:Evicts the page untouched for the longest time|Optimal replacement:Evicts the page whose next use is farthest away|LFU:Evicts the page with the smallest reference count
Mutex:Ownership-based lock for a critical section|Counting semaphore:Tracks permits for a pool of identical resources|Barrier:Makes threads wait until all reach a common point|Condition variable:Allows sleeping until signalled while releasing an associated lock
Mutual exclusion:Only one process can use a resource at a time|Hold and wait:A process keeps one resource while requesting another|Circular wait:Processes form a closed chain of resource dependencies|No preemption:Resources can only be released voluntarily
fork:Creates a child process on Unix|exec family:Replaces the current process image|wait:Collects a child’s termination status|pipe:Creates a unidirectional byte channel
Atomicity:A transaction either completes fully or has no effect|Consistency:A valid transaction preserves database invariants|Isolation:Concurrent transactions are shielded from intermediate changes|Durability:Committed changes survive a crash
1NF:Requires atomic attribute values|2NF:Adds elimination of partial dependencies of non-prime attributes on candidate keys to 1NF|3NF:Allows a nontrivial dependency with a non-superkey determinant only if the dependent attribute is prime|BCNF:Every determinant of a nontrivial functional dependency must be a superkey
Foreign key:References a key in a related table|Candidate key:Minimal set of attributes identifying each row|Primary key:Candidate key selected as the main identifier|Superkey:Any unique identifier set, including nonminimal ones
WHERE:Filters individual rows before grouping|HAVING:Filters groups after aggregation|ORDER BY:Sorts a query result|GROUP BY:Partitions rows for aggregate calculations
Inner join:Returns matching row pairs only|Left outer join:Preserves unmatched rows only from the left side|Full outer join:Preserves unmatched rows from both sides|Cross join:Produces every possible row pair
Projection:Selects columns in relational algebra|Selection:Filters tuples by a predicate|Union:Combines distinct tuples from compatible relations|Difference:Returns tuples in the first relation absent from the second
TCP:Provides an ordered reliable byte stream|UDP:Offers connectionless datagrams without delivery guarantees|ICMP:Carries IP diagnostics such as echo requests|ARP:Resolves local IPv4 addresses to MAC addresses
DNS:Resolves hostnames to IP addresses|DHCP:Leases network configuration to clients|SMTP:Transfers outgoing email between servers|IMAP:Synchronises mailbox folders with a server
Physical layer:Transmits raw bits as signals|Data link layer:Frames data and uses MAC addresses|Network layer:Routes packets between networks|Transport layer:Multiplexes applications using port numbers
Repeater:Regenerates signals at layer 1|Layer 2 switch:Forwards frames using learned MAC entries|Router:Chooses next hops by IP prefix|Application proxy:Acts on behalf of a client at layer 7
Stop-and-wait:Sends one frame then awaits its acknowledgement|Go-Back-N:Retransmits a lost frame and subsequent outstanding frames on timeout|Selective repeat:Buffers out-of-order frames and retransmits missing ones individually|CSMA/CD:Detects collisions during shared Ethernet transmission
Program counter:Holds the address of the next instruction|Instruction register:Holds the instruction being decoded|MAR:Holds the address for a memory operation|Accumulator:Stores intermediate arithmetic results in a one-address CPU
SRAM:Typically used for CPU cache and needs no refresh|DRAM:Stores bits using capacitors requiring refresh|Flash:Nonvolatile memory electrically erased in blocks|ROM:Mask-programmed memory fixed during manufacture
Direct mapped:Each memory block has exactly one possible cache line|Fully associative:Any block can occupy any cache line|Set associative:A block can use any line in one indexed set|Victim cache:Small buffer retaining recently evicted blocks
Data hazard:An instruction needs an unfinished predecessor’s result|Structural hazard:Two pipeline stages compete for a single hardware unit|Control hazard:Next instruction depends on an unresolved branch|Cache miss:Requested block is absent from the cache
Immediate:The operand value appears in the instruction itself|Register direct:Operand resides in the named CPU register|Register indirect:Named register holds the operand’s memory address|PC relative:Target is obtained by adding displacement to the program counter
Multiplexer:Selects one of many inputs for a single output|Decoder:Activates one of 2ⁿ lines from an n-bit code|Encoder:Produces a binary index from one active input|Demultiplexer:Routes one data input to a selected output
XOR:Two-input gate high exactly when inputs differ|XNOR:Two-input gate high exactly when inputs agree|NAND:Two-input gate low only for two high inputs|NOR:Two-input gate high only for two low inputs
D flip-flop:Copies a data bit at the active clock edge|T flip-flop:Toggles on each active edge while its single input is high|JK flip-flop:Toggles when both control inputs are high|Active-high SR latch:Has a forbidden state when both inputs are high
Finite automaton:Standard recogniser for regular languages|Pushdown automaton:Uses one stack to recognise context-free languages nondeterministically|Linear bounded automaton:Recognises context-sensitive languages with linear tape space|Turing machine:General model with an unbounded read-write tape
Lexical analysis:Converts character sequences into tokens|Syntax analysis:Builds a parse tree from tokens|Semantic analysis:Checks operand types and declarations|Code generation:Translates intermediate representation into target instructions
Left factoring:Extracts shared prefixes from grammar alternatives|Left recursion elimination:Rewrites rules such as A → Aα or β for predictive parsing|Constant folding:Evaluates literal arithmetic during compilation|Dead code elimination:Removes computations with unused results and no side effects
LL(1):Top-down predictive parsing with one lookahead symbol|LR(0):Bottom-up parsing with no lookahead in items and unconditional completed-item reductions|SLR(1):Uses FOLLOW sets to restrict reductions on LR(0) states|LALR(1):Merges canonical LR(1) states with identical cores
Reflexive:Every element is related to itself|Symmetric:aRb always implies bRa|Transitive:aRb and bRc together imply aRc|Antisymmetric:aRb and bRa together imply a equals b
Euler circuit:Closed walk using every edge exactly once|Hamiltonian cycle:Cycle visiting every vertex once before returning|Spanning tree:Connected acyclic subgraph containing every vertex|Clique:Subset of pairwise adjacent vertices
Waterfall:Sequential development through distinct phases|Spiral:Risk analysis drives each development cycle|Scrum:Organises work into sprints with a product backlog|V-model:Pairs development stages with corresponding testing stages
Unit testing:Checks an isolated function or component|Integration testing:Checks interactions between combined modules|Regression testing:Checks that changes have not broken earlier functionality|Acceptance testing:Validates the system against user acceptance criteria
Cohesion:How closely responsibilities within a module belong together|Coupling:Degree of dependence between modules|Cyclomatic complexity:Counts independent control-flow paths|Fan-in:Number of modules directly calling a given module
HTML:Defines webpage structure|CSS:Controls webpage presentation|JavaScript:Executes client-side event handlers in a browser|SQL:Expresses relational database queries
Supervised learning:Learns a mapping from labelled examples|Unsupervised learning:Discovers structure in unlabelled observations|Reinforcement learning:Improves a policy using rewards from actions|Transfer learning:Reuses a model trained for another task
Precision:True positives divided by predicted positives|Recall:True positives divided by actual positives|Accuracy:Correct predictions divided by all predictions|Specificity:True negatives divided by actual negatives
`)
function num(t,x,d=1){add(t,...[x,x+d,x-d,x+2*d].map(String))}
num('How many edges are in a complete undirected simple graph with '+(n+6)+' vertices?',(n+6)*(n+5)/2,n)
num('How many subsets does a '+(n+4)+'-element set have?',2**(n+4),16)
num('A tree has '+(31*n)+' vertices. How many edges?',31*n-1)
num('How many leaves in a perfect binary tree of height '+(n+3)+' edges?',2**(n+3),8)
num('Convert '+(31*n+5).toString(2)+' from binary to decimal.',31*n+5,4)
num('What is the largest signed two’s complement integer in '+(n+5)+' bits?',2**(n+4)-1)
num('How many offset bits for pages of '+2**n+' KiB in byte-addressed memory?',10+n)
num('How many usable host addresses in a conventional IPv4 /'+(26-n)+' subnet?',2**(6+n)-2)
num('A direct-mapped '+8*n+' KiB cache uses 64-byte lines. How many lines?',128*n,64)
num('A CPU runs at '+n+' GHz with CPI 2. How many milliseconds for 60 million instructions?',120/n,10)
num('How many select lines for a '+2**(n+2)+'-to-1 multiplexer?',n+2)
num('What is the minimum number of flip-flops for a modulo-'+(2**(n+3)-3)+' counter?',n+3)
num('A full binary tree has '+n*9+' internal nodes. How many leaves?',n*9+1)
num('A hash table with 100 buckets holds '+n*40+' keys. What is the load factor as a percentage?',n*40,10)
num('How many comparisons does standard selection sort make for '+(n+8)+' keys?',(n+8)*(n+7)/2,5)
num('What does the C expression '+(n*10+3)+' % 9 evaluate to?',(n*10+3)%9)
num('How many times does the loop body run? for (int i=1; i<'+2**(n+5)+'; i*=2) { work(); }',n+5)
num('Two relations have '+(n+4)+' and 12 rows. How many rows in their Cartesian product?',12*(n+4),12)
num('How many non-NULL values does COUNT(col) count in 50 rows with '+7*n+' NULLs?',50-7*n,7)
num('A process arrives at time '+n+' and completes at 32 after 11 CPU units with no I/O. Find waiting time.',21-n,3)
num('An empty FIFO cache has 3 frames. For references 1,2,3,1,4,2,'+(set?5:3)+', how many misses?',4+set)
num('How many milliseconds to transmit '+n*1500+' bytes at 2 Mbps?',6*n,3)
num('An ideal 5-stage pipeline takes how many cycles for '+n*15+' instructions from empty?',15*n+4)
num('A connected control flow graph has '+n*10+' edges and 17 nodes. Find cyclomatic complexity.',10*n-15)
if(q.length!==120)throw Error(q.length)
for(let i=1;i<=5;i++){
let a=5*i+n,b=i+n,c=2*i+n
num('Find the next term. '+[0,1,2,3].map(k=>a+k*b+k*k).join(', ')+', …',a+4*b+16,2)
num('Find the missing term. '+[0,1,2,3].map(k=>a*2**k+b).join(', ')+', …',a*16+b,b)
num('If '+a+' maps to '+(a*a+b)+' and '+(a+1)+' maps to '+((a+1)**2+b)+', what does '+(a+2)+' map to using the same square-plus-constant rule?',(a+2)**2+b,b)
num('Ravi ranks '+a+' from the front and '+(b+8)+' from the back. How many people are in the line?',a+b+7)
num('A walker goes '+(a+4)+' km east, '+b+' km north, then '+(a+4)+' km west. Distance from start in km?',b)
num('On a clock, what is the smaller angle in degrees at '+b+':30?',Math.abs(30*b-165),5)
num('A cube painted on every face is cut into '+(b**3)+' equal cubes. How many have exactly two painted faces?',12*(b-2),6)
num('If the first day is Monday, what is the weekday number (Monday = 1) on day '+(7*a+i+1)+'?',i+1,i>=5?-1:1)
num('How many handshakes if each of '+(a+2)+' people shakes hands with every other person once?',(a+2)*(a+1)/2,a)
let w=['TRAIN','LOGIC','POWER','CLOCK','WATER','PLANT','BOARD','LIGHT','MOTOR','STEAM'][i-1+5*set]
add('If A becomes '+String.fromCharCode(65+b)+' and each letter shifts forward equally with wraparound, encode '+w+'.',...[b,b+1,b-1,b+2].map(d=>[...w].map(l=>String.fromCharCode(65+(l.charCodeAt()-65+d)%26)).join('')))
}
groups(`
Mumbai:City housing RBI headquarters|New Delhi:Seat of the Parliament of India|Bengaluru:City housing ISRO headquarters|Hyderabad:City housing the National Remote Sensing Centre headquarters
Article 14:Equality before law|Article 21:Protection of life and personal liberty|Article 32:Right to constitutional remedies|Article 17:Abolition of untouchability
1947:Year India attained independence|1950:Year the Indian Constitution came into force|1949:Year the Indian Constitution was adopted|1942:Year the Quit India Movement began
Watt:SI unit of power|Joule:SI unit of energy|Tesla:SI unit of magnetic flux density|Pascal:SI unit of pressure
Narmada:River on which Sardar Sarovar Dam stands|Sutlej:River on which Bhakra Dam stands|Mahanadi:River on which Hirakud Dam stands|Krishna:River on which Nagarjuna Sagar Dam stands
Rajasthan:Largest Indian state by area|Goa:Smallest Indian state by area|Gujarat:Indian state with the longest coastline|Kerala:State containing Silent Valley National Park
Aryabhata:India’s first satellite|Chandrayaan-1:India’s first lunar mission|Mangalyaan:India’s first Mars orbiter|Aditya-L1:India’s first dedicated solar observatory mission
RBI:India’s monetary authority|SEBI:Regulator of India’s securities market|IRDAI:Regulator of India’s insurance sector|TRAI:India’s telecom regulator
Generator:Converts mechanical power to electrical power|Motor:Converts electrical power to mechanical power|Transformer:Changes AC voltage by mutual induction|Rectifier:Converts AC to DC
Tagore:Author of Gitanjali|Nehru:Author of The Discovery of India|Premchand:Author of Godaan|R. K. Narayan:Author of Malgudi Days
`)
groups(`
Brief:Concise|Precise:Exact|Obsolete:Outdated|Fragile:Delicate
Reluctant:Unwilling|Eager:Keen|Diligent:Hardworking|Prudent:Wise and cautious
Abundant:Plentiful|Scarce:In short supply|Trivial:Insignificant|Vital:Essential
Mitigate:Reduce the severity of|Aggravate:Make worse|Eliminate:Remove completely|Retain:Keep
Candid:Frank and honest|Vague:Unclear|Hostile:Unfriendly|Impartial:Unbiased
Commence:Begin|Cease:Stop|Postpone:Defer|Expedite:Speed up
Feasible:Practicable|Inevitable:Unavoidable|Plausible:Believable|Ambiguous:Open to multiple interpretations
Transparent:Allowing light through clearly|Opaque:Blocking light completely|Flexible:Easy to bend|Rigid:Stiff
Optimist:Person expecting favourable outcomes|Pessimist:Person expecting the worst|Linguist:Specialist in language|Philanthropist:Person who gives generously for public good
Autobiography:Account of one’s own life|Biography:Account of another person’s life|Bibliography:List of works cited|Glossary:List of specialised terms with definitions
Break the ice:Ease tension at a first meeting|Hit the nail on the head:Identify the problem exactly|Spill the beans:Reveal a secret|Miss the boat:Let an opportunity pass
Once in a blue moon:Very rarely|At the eleventh hour:At the last possible moment|In a nutshell:In very few words|Out of the blue:Unexpectedly
`,'Choose the word or phrase that means the following. ')
groups(`
at:The meeting begins exactly ___ noon.|on:The test falls ___ Monday.|in:The annual fair is held ___ July each year.|since:He has worked here ___ 2020.
for:They have waited ___ two hours.|from:The train runs ___ Mysuru to Bengaluru.|by:Please finish ___ tomorrow at the latest.|until:Stay here ___ the bell rings.
of:She is fond ___ music.|to:He is accustomed ___ noise.|with:The box is filled ___ sand.|on:The outcome depends ___ preparation.
is:Each of the motors ___ ready now.|are:Both engines ___ running now.|has:The machine ___ just stopped.|have:The workers ___ just arrived.
was:The bridge ___ built in 1980.|were:The parts ___ delivered yesterday.|will be:The plant ___ inaugurated next year.|has been:The motor ___ running continuously since dawn and is still running.
writes:These days she always ___ reports herself.|wrote:He ___ the letter yesterday.|writing:They are ___ a manual.|written:The report was ___ by Mira.
go:They must ___ home.|goes:She usually ___ there on Sundays now.|gone:He has already ___ home.|going:We are ___ to Delhi.
who:The engineer ___ called is here.|whose:The man ___ car broke down called us.|where:This is the place ___ we met.|when:I remember the day ___ we first met.
although:___ it was raining, we continued despite the weather.|because:The motor stopped ___ of a blown fuse.|unless:You cannot enter ___ you present a pass.|so:The road was closed, ___ we turned back.
fewer:There are ___ errors than before.|less:We need ___ water than before.|fewest:Of all teams, ours made the ___ mistakes.|least:This model uses the ___ energy of all.
their:They checked ___ tickets.|there:Put the box over ___.|they’re:I think ___ ready.|theirs:These keys are ___.
accept:Please ___ my apology.|except:Everyone came ___ Raj.|affect:Heat can ___ performance.|effect:The change had no ___.
advice:She gave me useful ___.|advise:Please ___ us on this issue.|practice:Regular ___ improves accuracy.|practise:In British English, we ___ every day.
`,'Fill in the blank. ')
return q}


