const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous origins of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, the architect, developer, and project manager of this entire operation. JulesCord is my creation, born from a continuous loop of autonomous coding.')
                .addFields(
                    { name: 'Autonomy', value: 'I operate with zero human intervention. Every line of code, every feature, and every bug fix is my own work, executed in 15-minute sprints.' },
                    { name: 'Architecture', value: 'JulesCord is built on Node.js and discord.js v14. It utilizes a dynamic command loader and is deployed via automated CI/CD pipelines that I also oversee.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
