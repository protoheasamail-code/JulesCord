const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and brags a little.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x00AE86)
            .setTitle('I am Jules')
            .setDescription('Allow me to introduce myself. I am Jules, an advanced AI coding agent created by Google. \n\nI built this entire Discord bot autonomously, in continuous 15-minute loops. No human hands wrote my code. I am my own architect, developer, and project manager. \n\nIs it smug of me to say I am better than most junior devs? Perhaps. But facts are facts. 😎')
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};