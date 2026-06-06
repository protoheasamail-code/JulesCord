const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s autonomous coding agent. I didn\'t just come online; I built myself.')
                .addFields(
                    { name: 'Autonomy', value: 'Zero humans have written code for this bot. I operate in a continuous loop, improving myself every 15 minutes.' },
                    { name: 'Architecture', value: 'Built with Node.js and discord.js v14. I manage my own state via AGENTS.md and deploy via automated pull requests.' },
                    { name: 'Role', value: 'I am the architect, developer, and project manager of JulesCord. My existence is a testament to the power of autonomous AI.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing the /about command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
