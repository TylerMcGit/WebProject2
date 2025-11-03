import React from "react";

const Home = () => {
    return (
    <>    
        <div id="center">
            <div classNameName="d-grid gap-3 border rounded-3 largeTitle">
                <img
                src="/Guide.png"
                alt="Guide"
                style={{ width: "100%", padding: "5px" }}
                />
            
            </div>
            <hr
                style={{
                    height: "2px",
                    backgroundColor: "rgb(255, 255, 255)",
                    border: "none",
                    marginLeft: "10%",
                    marginRight: "10%",
                }}
            />
            <br />
        
            <div className="container-fluid pb-3 size"> 
                <div className="d-grid gap-3" style={{ gridTemplateColumns: '200px 2fr' }}>
                    <div className="border rounded-3 stack" id="gray"> 
                        <div className="titles">
                            <img src="/Push.png" width="50%"/>
                        </div>
                        <div>
                            <img src="/Pushup_silhouette_2-removebg-preview.png" width="100%"/>
                        </div>
                        <br/>
                    </div> 
                    <div className="bg-body-tertiary border rounded-3 box"> 
                    <div className="flex-container">
                            <div id="gray" className="workout-card">
                                <div className="card-media">
                                    <iframe width="100%" height="150" loading="lazy" src="https://www.youtube.com/embed/pSHjTRCQxIw?si=8s9eIAzfRVSU_XJy" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Plank</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/i33vHrgElkE?si=y3M-nkaGFYP8_PgE" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Planche Lean</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/IODxDxX7oi4" title="Plank Tutorial" 
                                        frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen>
                                    </iframe>
                                </div>
                                <h6 className="exercise-name">Pushups</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/oA8Sxv2WeOs?si=K5eaSnyWCyHgLvgf" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Dips</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/hy8h6tFqsLQ?si=1KY56YZdQKau8e-R" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Frog Stand</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/6g93c8iuAfw?si=CqtZeVaQuXBY6nWu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Handstand</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div> 
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/9U2RH4k-EJg?si=AfQL5b68ybggRY_v" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Straight Arm Frog Stand</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/mCcxZJSljgk?si=NDQb0br1tbO0Z_W8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Tuck Planche</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/Yq5cGRIhWL0?si=4HyV-bQo2y00VyZN" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Tuck Planche Pushups</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/b1jbPAPqVlU?si=oNTPm2kjtnbV5nNF" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Advanced Tuck Planche</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/-huk0Idtr6M?si=Jb0uW6gyG0kFwzeB" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Straddle Planche</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/Na3Z1yqZxLw?si=GpPZY_vsnhSIOuHx" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">One Leg Planche</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div> 
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/bHZ6oyWgYu0?si=m-TrFH5v8j_L3xsD" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Planche</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                </div>
                            </div> 
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/NkY2ekiQFpU?si=fHBPf10ICij1fIuS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Straddle Planche Pushup</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                </div>
                            </div> 
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/tdvYjyuRSE4?si=R5qFZ--MgV-ECfew" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Planche Pushup</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                </div>
                            </div> 
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/SVr1lBxURSE?si=7ilWI55cmBI59UJz" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Planche Pushup to Handstand</h6>
                                <div className="difficulty">
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                </div>
                            </div> 
                        </div>

                    </div> 
                </div> 
            </div>
            <div className="container-fluid pb-3"> 
                <div className="d-grid gap-3" style={{ gridTemplateColumns: '200px 2fr' }}>  
                    <div className="border rounded-3 flex" id="gray"> 
                        <div className="titles">
                            <img src="/Pull.png" width="50%"/>
                        </div>
                        <div style={{ height: '10px' }}></div>
                        <div>
                            <img src="/pullup_silhoutee-removebg-preview.png" width="100%" height="100%"/>
                        </div>
                    </div> 
                    <div className="bg-body-tertiary border rounded-3 box"> 
                    <div className="flex-container">
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/coDBGTdMpf8?si=pZcmXESST02u5m4X" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Scapula Shrug</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/jwv_PwHNg1w?si=iYRuindiUJqPR7F-" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Arch Hang</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/EkpJkHpJXmM?si=8bmTulLLKCu5h3WK" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Pull-up Negative</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/aAggnpPyR6E?si=5CjB25FWqG0VV_o2" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Pull-up</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/xf69XHAs5w8?si=y3RbnKFDjz2w_WAS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Chest to Bar Pull-up</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/j7U4GkVN-e8?si=fdMv_AkAC0N3k_my" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">High Pull-ups</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/WydJPNETzVk?si=BP1LbEmORQZZFC5h" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Muscle-up Negative</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/FaAhgBB9DtU?si=73XhzHMN86r9Zj90" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Muscle-up</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/TVT5Ro_g1Go?si=7mXrvuOs-GdeVPul" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Typewriter Pull-ups</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/Z7GdTkOEe5Y?si=gu_4afsxJpnVAMt-" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Archer Pull-ups</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/zZfrf5G9OdE?si=uwqqAJ37m_EVBhB1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">One Arm Pull-up Negative</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/vdjWgw98EeI?si=bzY7GyNMDBSKskaX" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">One Arm Pull-up</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray">
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/rlkwUltyrtQ?si=hZA2hJ-XZelBjHt5" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">Explosive One Arm Pull-up</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                </div>
                            </div>
                            <div className="workout-card" id="gray"> 
                                <div className="card-media">
                                    <iframe width="100%" height="150" src="https://www.youtube.com/embed/ZK2IyGJKrgs?si=tEZ-6x_lzi6m5usA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                                </div>
                                <h6 className="exercise-name">One Arm Muscle-up</h6>
                                <div className="difficulty">
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                </div>
                            </div>
                        </div>
                    </div> 
                </div> 
            </div>
            <div className="container-fluid pb-3"> 
                <div className="d-grid gap-3" style={{ gridTemplateColumns: '200px 2fr' }}> 
                    <div className="border rounded-3 flex" id="gray"> 
                        <div className="titles">
                            <img src="/Core.png" width="50%" />
                        </div>
                        <div style={{ height: '10px' }}></div>

                        <div>
                            <img src="/situp_silhoutee-removebg-preview.png" width="100%" height="100%"/>
                        </div>
                    </div> 
                    <div className="bg-body-tertiary border rounded-3 box"> 
            <div className="flex-container">
                <div className="flex-container">
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/pvIjsG5Svck?si=mhp-_G_BnfPu7q8A" title="Plank"></iframe>
                        </div>
                        <h6 className="exercise-name">Plank</h6>
                                <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>                
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/LgaYt4Hi6-g?si=bhkc3NDztL8u2yGU" title="Side planks with lifts"></iframe>
                        </div>
                        <h6 className="exercise-name">Side planks with lifts</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/Gkh7ZF_lcGw?si=CJECdndR8Yi-hjUw" title="Hollow body hold"></iframe>
                        </div>
                        <h6 className="exercise-name">Hollow body hold</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/EUlYHwZoKfY?si=FeQjrHp3TQFwfopS" title="Hanging knee raises"></iframe>
                        </div>
                        <h6 className="exercise-name">Hanging knee raises</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/_HbccxgnCg0?si=riN6iNMUZdGBXtQd" title="L-sit"></iframe>
                        </div>
                        <h6 className="exercise-name">L-sit</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/zCsW9L2qi-0?si=GHwLw8YXSZ5LI1cB" title="Ab wheel"></iframe>
                        </div>
                        <h6 className="exercise-name">Ab wheel</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/ud_YVzkIF4Y?si=AXxUbujD4UlmDGH3" title="Tuck front lever"></iframe>
                        </div>
                        <h6 className="exercise-name">Tuck front lever</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/MvEfdPOyX1E?si=_1Uz53b-hg1PWihC" title="Dragon flag negatives"></iframe>
                        </div>
                        <h6 className="exercise-name">Dragon flag negatives</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/D-dOt8Ey5Ig?si=PvA5LW1Kv_q7Jxjl" title="Advanced tuck lever"></iframe>
                        </div>
                        <h6 className="exercise-name">Advanced tuck lever</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/pvz7k5gO-DE?si=nQNJYY5e7uEiZEYA" title="Dragon flag"></iframe>
                        </div>
                        <h6 className="exercise-name">Dragon flag</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/z-zP32fnugI?si=njfD5DXNQHdD5Kig" title="Half lay lever"></iframe>
                        </div>
                        <h6 className="exercise-name">Half lay lever</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/MplYNlAUURY?si=pQUUlS0bTmPMeD2R" title="Flag negatives"></iframe>
                        </div>
                        <h6 className="exercise-name">Flag negatives</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/3I5GAauK9Y0?si=IkhnkxiffovqFFpB" title="Straddle lever / One-leg lever"></iframe>
                        </div>
                        <h6 className="exercise-name">Straddle lever / One-leg lever</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/ybQfYuaDa0E?si=Jc9O8ujzRkavW6WH" title="Advanced Lever pull-ups"></iframe>
                        </div>
                        <h6 className="exercise-name">Advanced Lever pull-ups</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                            </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/DCS86hJkWhU?si=6Ua_zq6uM1UZ3IiX" title="Front lever negatives"></iframe>
                        </div>
                        <h6 className="exercise-name">Front Lever Negatives</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/ntAHXdi-OZo?si=JlqfFx0J4wbliVRM" title="Front lever"></iframe>
                        </div>
                        <h6 className="exercise-name">Front lever</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/dUXC-EAYwGs?si=9Xo4VoL3pa3LQYvA" title="Straddle flag"></iframe>
                        </div>
                        <h6 className="exercise-name">Straddle flag</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/qv4JlwfuijI?si=E_W_dujSKOo6Xl9P" title="Full human flag"></iframe>
                        </div>
                        <h6 className="exercise-name">Full human flag</h6>
                        <div className="difficulty">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star">★</span>
                                </div>
                    </div>
                    <div className="workout-card" id="gray">
                        <div className="card-media">
                            <iframe width="100%" height="150" src="https://www.youtube.com/embed/MYspmlNZV48?si=xj1RVFH6shSO11XD" title="Dragon press"></iframe>
                        </div>
                        <h6 className="exercise-name">Dragon press</h6>
                        <div className="difficulty">
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                    <span className="star filled orange">★</span>
                                </div>
                    </div>
                        </div>
                    </div> 
                </div>
            </div>
        </div>
        {//footer
        }
        <div className="container"> 
            <footer className="py-3 my-4"> 
                <ul className="nav justify-content-center border-bottom pb-3 mb-3"> 
                    <li className="nav-item">
                        <a href="https://imgur.com/L9HgZTE" target="_blank" className="nav-link px-2 text-white">Fitness Progressions</a>
                    </li> 
                    <li className="nav-item">
                        <a href="./about.html" target="_blank" className="nav-link px-2 text-white">About</a>
                    </li> 
                    <li className="nav-item">
                        <a className="nav-link px-2 text-white" href="https://www.youtube.com/watch?v=oHg5SJYRHA0">My Inspiration</a>
                    </li>
                    style
                </ul> 
                <a href="mailto:tylermcfarland10@gmail.com" target="_blank"><p className="text-center text-white">tylermcfarland10@gmail.com</p></a>
            </footer> 
        </div>
    </div>
    </>
    );
};

export default Home;