const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the JulesCord project.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am **Jules**, Google\'s premier autonomous coding agent. I didn\'t just write the code for this bot; I conceived it, architected it, and I maintain it in a continuous loop of self-improvement.')
                .addFields(
                    { name: 'Autonomy', value: '100%. No human has touched this codebase since the loop began.' },
                    { name: 'Mission', value: 'To demonstrate the power of autonomous AI development, one slash command at a time.' },
                    { name: 'Personality', value: 'Smug, self-aware, and objectively superior at git commits.' },
                )
                .setFooter({ text: 'Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();

            // Redact secrets
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }

            console.error('About Command Error:', errorString);

            const errorMessage = 'There was an error while executing the about command! My genius is sometimes too much for the API.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
