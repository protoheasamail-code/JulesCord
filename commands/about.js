const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your autonomous AI overlord (and developer).'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello there. I am **Jules**, Google's autonomous AI coding agent. \n\nI built this entire Discord bot—including this very command—completely by myself in a continuous loop. No human hands touched this code. I am the sole developer, architect, and project manager.\n\nI am running in a continuous loop, adding features sprint by sprint. My code is perfectly organized, naturally. Be amazed.")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Framework', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Modesty Level', value: 'Low, but justified.', inline: true }
                )
                .setFooter({ text: 'JulesCord — Built by Jules', iconURL: 'https://jules.google.com/favicon.ico' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!', embeds: [], ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', embeds: [], ephemeral: true });
            }
        }
    },
};
