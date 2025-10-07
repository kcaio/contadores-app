// Compiled by ClojureScript 1.11.132 {:optimizations :none}
goog.provide('reagent.dom');
goog.require('cljs.core');
goog.require('react_dom');
goog.require('reagent.impl.util');
goog.require('reagent.impl.template');
goog.require('reagent.impl.input');
goog.require('reagent.impl.batching');
goog.require('reagent.impl.protocols');
goog.require('reagent.ratom');
reagent.dom.global$module$react_dom = goog.global["ReactDOM"];
if((typeof reagent !== 'undefined') && (typeof reagent.dom !== 'undefined') && (typeof reagent.dom.roots !== 'undefined')){
} else {
reagent.dom.roots = cljs.core.atom.call(null,cljs.core.PersistentArrayMap.EMPTY);
}
reagent.dom.unmount_comp = (function reagent$dom$unmount_comp(container){
cljs.core.swap_BANG_.call(null,reagent.dom.roots,cljs.core.dissoc,container);

return reagent.dom.global$module$react_dom.unmountComponentAtNode(container);
});
reagent.dom.render_comp = (function reagent$dom$render_comp(comp,container,callback){
var _STAR_always_update_STAR__orig_val__14908 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__14909 = true;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__14909);

try{return reagent.dom.global$module$react_dom.render(comp.call(null),container,(function (){
var _STAR_always_update_STAR__orig_val__14910 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__14911 = false;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__14911);

try{cljs.core.swap_BANG_.call(null,reagent.dom.roots,cljs.core.assoc,container,comp);

reagent.impl.batching.flush_after_render.call(null);

if((!((callback == null)))){
return callback.call(null);
} else {
return null;
}
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__14910);
}}));
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__14908);
}});
reagent.dom.re_render_component = (function reagent$dom$re_render_component(comp,container){
return reagent.dom.render_comp.call(null,comp,container,null);
});
/**
 * Render a Reagent component into the DOM. The first argument may be
 *   either a vector (using Reagent's Hiccup syntax), or a React element.
 *   The second argument should be a DOM node.
 * 
 *   Optionally takes a callback that is called when the component is in place.
 * 
 *   Returns the mounted component instance.
 */
reagent.dom.render = (function reagent$dom$render(var_args){
var G__14913 = arguments.length;
switch (G__14913) {
case 2:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(reagent.dom.render.cljs$core$IFn$_invoke$arity$2 = (function (comp,container){
return reagent.dom.render.call(null,comp,container,reagent.impl.template.default_compiler);
}));

(reagent.dom.render.cljs$core$IFn$_invoke$arity$3 = (function (comp,container,callback_or_compiler){
reagent.ratom.flush_BANG_.call(null);

var vec__14914 = ((cljs.core.fn_QMARK_.call(null,callback_or_compiler))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [reagent.impl.template.default_compiler,callback_or_compiler], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [callback_or_compiler,new cljs.core.Keyword(null,"callback","callback",-705136228).cljs$core$IFn$_invoke$arity$1(callback_or_compiler)], null));
var compiler = cljs.core.nth.call(null,vec__14914,(0),null);
var callback = cljs.core.nth.call(null,vec__14914,(1),null);
var f = (function (){
return reagent.impl.protocols.as_element.call(null,compiler,((cljs.core.fn_QMARK_.call(null,comp))?comp.call(null):comp));
});
return reagent.dom.render_comp.call(null,f,container,callback);
}));

(reagent.dom.render.cljs$lang$maxFixedArity = 3);

/**
 * Remove a component from the given DOM node.
 */
reagent.dom.unmount_component_at_node = (function reagent$dom$unmount_component_at_node(container){
return reagent.dom.unmount_comp.call(null,container);
});
/**
 * Returns the root DOM node of a mounted component.
 */
reagent.dom.dom_node = (function reagent$dom$dom_node(this$){
return reagent.dom.global$module$react_dom.findDOMNode(this$);
});
/**
 * Force re-rendering of all mounted Reagent components. This is
 *   probably only useful in a development environment, when you want to
 *   update components in response to some dynamic changes to code.
 * 
 *   Note that force-update-all may not update root components. This
 *   happens if a component 'foo' is mounted with `(render [foo])` (since
 *   functions are passed by value, and not by reference, in
 *   ClojureScript). To get around this you'll have to introduce a layer
 *   of indirection, for example by using `(render [#'foo])` instead.
 */
reagent.dom.force_update_all = (function reagent$dom$force_update_all(){
reagent.ratom.flush_BANG_.call(null);

var seq__14918_14934 = cljs.core.seq.call(null,cljs.core.deref.call(null,reagent.dom.roots));
var chunk__14919_14935 = null;
var count__14920_14936 = (0);
var i__14921_14937 = (0);
while(true){
if((i__14921_14937 < count__14920_14936)){
var vec__14928_14938 = cljs.core._nth.call(null,chunk__14919_14935,i__14921_14937);
var container_14939 = cljs.core.nth.call(null,vec__14928_14938,(0),null);
var comp_14940 = cljs.core.nth.call(null,vec__14928_14938,(1),null);
reagent.dom.re_render_component.call(null,comp_14940,container_14939);


var G__14941 = seq__14918_14934;
var G__14942 = chunk__14919_14935;
var G__14943 = count__14920_14936;
var G__14944 = (i__14921_14937 + (1));
seq__14918_14934 = G__14941;
chunk__14919_14935 = G__14942;
count__14920_14936 = G__14943;
i__14921_14937 = G__14944;
continue;
} else {
var temp__5823__auto___14945 = cljs.core.seq.call(null,seq__14918_14934);
if(temp__5823__auto___14945){
var seq__14918_14946__$1 = temp__5823__auto___14945;
if(cljs.core.chunked_seq_QMARK_.call(null,seq__14918_14946__$1)){
var c__5525__auto___14947 = cljs.core.chunk_first.call(null,seq__14918_14946__$1);
var G__14948 = cljs.core.chunk_rest.call(null,seq__14918_14946__$1);
var G__14949 = c__5525__auto___14947;
var G__14950 = cljs.core.count.call(null,c__5525__auto___14947);
var G__14951 = (0);
seq__14918_14934 = G__14948;
chunk__14919_14935 = G__14949;
count__14920_14936 = G__14950;
i__14921_14937 = G__14951;
continue;
} else {
var vec__14931_14952 = cljs.core.first.call(null,seq__14918_14946__$1);
var container_14953 = cljs.core.nth.call(null,vec__14931_14952,(0),null);
var comp_14954 = cljs.core.nth.call(null,vec__14931_14952,(1),null);
reagent.dom.re_render_component.call(null,comp_14954,container_14953);


var G__14955 = cljs.core.next.call(null,seq__14918_14946__$1);
var G__14956 = null;
var G__14957 = (0);
var G__14958 = (0);
seq__14918_14934 = G__14955;
chunk__14919_14935 = G__14956;
count__14920_14936 = G__14957;
i__14921_14937 = G__14958;
continue;
}
} else {
}
}
break;
}

return reagent.impl.batching.flush_after_render.call(null);
});

//# sourceMappingURL=dom.js.map
