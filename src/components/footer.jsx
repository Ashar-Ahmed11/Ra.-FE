import React from 'react'

export default function Footer() {
    return (
        <div>
            <footer class="site-footer">
                <div class="container">
                    <div class="row px-2">
                        <div class="col-sm-12 col-md-6">
                            <h6>About</h6>
                            <p class="text-justify">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eligendi voluptates, tempora, quo cumque eum, distinctio sint quaerat doloremque tenetur blanditiis incidunt deserunt nulla? Rem impedit placeat ad est vel autem reprehenderit minima, libero, deleniti harum soluta similique esse sequi sint illo dolorum magnam adipisci dicta maxime dolor perferendis. Est omnis facere quibusdam dicta doloribus ad quo eaque excepturi alias esse amet, officia reiciendis consequuntur? Quaerat soluta ipsum et! Atque, amet voluptatem nostrum natus ducimus sint? Magni nihil eveniet aliquam saepe.</p>
                        </div>

                       
                    </div>
                    <hr/>
                </div>
                <div class="container">
                    <div class="row">
                        <div class="col-md-8 col-sm-6 col-xs-12">
                            <p class="copyright-text">Copyright &copy; 2023 All Rights Reserved by 
                                <a href="#"> Rais Akbar</a>
                            </p>
                            <p class="copyright-text">Site developed by: <a href='https://metatech-official.com' target="_blank">Metatech Official</a>
                                
                            </p>
                        </div>

                        <div class="col-md-4 col-sm-6 col-xs-12">
                            <ul class="social-icons">
                                <li><a class="facebook" href="https://www.facebook.com" target="_blank"><i class="fa fa-facebook"></i></a></li>
                                <li><a class="instagram" href="https://www.instagram.com" target="_blank"><i class="fa fa-instagram"></i></a></li>
                                {/* <li><a class="twitter" href="#"><i class="fa fa-twitter"></i></a></li>
                                <li><a class="dribbble" href="#"><i class="fa fa-dribbble"></i></a></li>
                                <li><a class="linkedin" href="#"><i class="fa fa-linkedin"></i></a></li> */}
                            </ul>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}